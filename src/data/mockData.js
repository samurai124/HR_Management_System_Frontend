export const INITIAL_EMPLOYEES = [
  {
    id: 'EMP-001',
    name: 'Sophia Benali',
    role: 'Senior Full Stack Developer',
    department: 'Ingénierie',
    email: 'sophia.benali@company.com',
    phone: '+212 6 12 34 56 78',
    status: 'Actif',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    hireDate: '2022-03-15',
    salary: 28000,
    leaveBalance: 18,
    contract: 'CDI'
  },
  {
    id: 'EMP-002',
    name: 'Karim Mansouri',
    role: 'Responsable Marketing',
    department: 'Marketing',
    email: 'karim.mansouri@company.com',
    phone: '+212 6 98 76 54 32',
    status: 'En congé',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    hireDate: '2021-08-01',
    salary: 22000,
    leaveBalance: 12,
    contract: 'CDI'
  },
  {
    id: 'EMP-003',
    name: 'Yasmine El Amrani',
    role: 'UI/UX Designer Lead',
    department: 'Design',
    email: 'yasmine.elamrani@company.com',
    phone: '+212 6 55 44 33 22',
    status: 'Actif',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    hireDate: '2023-01-10',
    salary: 24000,
    leaveBalance: 22,
    contract: 'CDI'
  },
  {
    id: 'EMP-004',
    name: 'Omar Tazi',
    role: 'Chef de Projet RH',
    department: 'Ressources Humaines',
    email: 'omar.tazi@company.com',
    phone: '+212 6 11 22 33 44',
    status: 'Actif',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    hireDate: '2020-05-18',
    salary: 26000,
    leaveBalance: 15,
    contract: 'CDI'
  },
  {
    id: 'EMP-005',
    name: 'Amine Chraibi',
    role: 'Ingénieur DevOps',
    department: 'Ingénierie',
    email: 'amine.chraibi@company.com',
    phone: '+212 6 77 88 99 00',
    status: 'Période d\'essai',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
    hireDate: '2024-02-01',
    salary: 23000,
    leaveBalance: 5,
    contract: 'CDD'
  },
  {
    id: 'EMP-006',
    name: 'Nadia Berrada',
    role: 'Analyste Financière',
    department: 'Finance',
    email: 'nadia.berrada@company.com',
    phone: '+212 6 44 33 22 11',
    status: 'Actif',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    hireDate: '2021-11-20',
    salary: 25000,
    leaveBalance: 14,
    contract: 'CDI'
  }
];

export const INITIAL_LEAVE_REQUESTS = [
  {
    id: 'LV-101',
    employeeName: 'Karim Mansouri',
    employeeId: 'EMP-002',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    type: 'Congé Payé',
    startDate: '2026-08-10',
    endDate: '2026-08-20',
    days: 8,
    reason: 'Vacances d\'été en famille',
    status: 'Approuvé',
    submittedAt: '2026-08-01'
  },
  {
    id: 'LV-102',
    employeeName: 'Sophia Benali',
    employeeId: 'EMP-001',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    type: 'Maladie',
    startDate: '2026-08-15',
    endDate: '2026-08-17',
    days: 2,
    reason: 'Consultation médicale urgente',
    status: 'En attente',
    submittedAt: '2026-08-11'
  },
  {
    id: 'LV-103',
    employeeName: 'Amine Chraibi',
    employeeId: 'EMP-005',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
    type: 'Télétravail Exceptionnel',
    startDate: '2026-08-18',
    endDate: '2026-08-19',
    days: 2,
    reason: 'Intervention à domicile',
    status: 'En attente',
    submittedAt: '2026-08-10'
  },
  {
    id: 'LV-104',
    employeeName: 'Nadia Berrada',
    employeeId: 'EMP-006',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    type: 'Congé Sans Solde',
    startDate: '2026-09-01',
    endDate: '2026-09-05',
    days: 5,
    reason: 'Formation personnelle externe',
    status: 'Refusé',
    submittedAt: '2026-07-28'
  }
];

export const INITIAL_ATTENDANCE = [
  {
    id: 'ATT-201',
    employeeName: 'Sophia Benali',
    employeeId: 'EMP-001',
    department: 'Ingénierie',
    date: '2026-08-11',
    checkIn: '08:45',
    checkOut: '17:30',
    status: 'Présent',
    workHours: '8h 45m'
  },
  {
    id: 'ATT-202',
    employeeName: 'Yasmine El Amrani',
    employeeId: 'EMP-003',
    department: 'Design',
    date: '2026-08-11',
    checkIn: '09:12',
    checkOut: '--:--',
    status: 'Retard',
    workHours: 'En cours'
  },
  {
    id: 'ATT-203',
    employeeName: 'Omar Tazi',
    employeeId: 'EMP-004',
    department: 'Ressources Humaines',
    date: '2026-08-11',
    checkIn: '08:30',
    checkOut: '17:00',
    status: 'Présent',
    workHours: '8h 30m'
  },
  {
    id: 'ATT-204',
    employeeName: 'Karim Mansouri',
    employeeId: 'EMP-002',
    department: 'Marketing',
    date: '2026-08-11',
    checkIn: '--:--',
    checkOut: '--:--',
    status: 'En congé',
    workHours: '0h 00m'
  },
  {
    id: 'ATT-205',
    employeeName: 'Amine Chraibi',
    employeeId: 'EMP-005',
    department: 'Ingénierie',
    date: '2026-08-11',
    checkIn: '08:55',
    checkOut: '--:--',
    status: 'Télétravail',
    workHours: 'En cours'
  }
];

export const INITIAL_PAYROLL = [
  {
    id: 'PAY-801',
    employeeId: 'EMP-001',
    employeeName: 'Sophia Benali',
    role: 'Senior Full Stack Developer',
    month: 'Août 2026',
    baseSalary: 28000,
    bonus: 2500,
    deductions: 1800,
    netPayable: 28700,
    status: 'Payé',
    paymentDate: '2026-08-01'
  },
  {
    id: 'PAY-802',
    employeeId: 'EMP-002',
    employeeName: 'Karim Mansouri',
    role: 'Responsable Marketing',
    month: 'Août 2026',
    baseSalary: 22000,
    bonus: 1000,
    deductions: 1200,
    netPayable: 21800,
    status: 'Payé',
    paymentDate: '2026-08-01'
  },
  {
    id: 'PAY-803',
    employeeId: 'EMP-003',
    employeeName: 'Yasmine El Amrani',
    role: 'UI/UX Designer Lead',
    month: 'Août 2026',
    baseSalary: 24000,
    bonus: 1500,
    deductions: 1400,
    netPayable: 24100,
    status: 'En cours',
    paymentDate: '2026-08-28'
  },
  {
    id: 'PAY-804',
    employeeId: 'EMP-004',
    employeeName: 'Omar Tazi',
    role: 'Chef de Projet RH',
    month: 'Août 2026',
    baseSalary: 26000,
    bonus: 1800,
    deductions: 1500,
    netPayable: 26300,
    status: 'En cours',
    paymentDate: '2026-08-28'
  }
];

export const RECENT_ACTIVITIES = [
  {
    id: 1,
    title: 'Nouvelle demande de congé',
    description: 'Sophia Benali a soumis une demande de congé maladie (2 jours).',
    time: 'Il y a 10 minutes',
    type: 'leave',
    iconColor: '#3b82f6'
  },
  {
    id: 2,
    title: 'Nouveau collaborateur ajouté',
    description: 'Amine Chraibi à rejoint l\'équipe Ingénierie.',
    time: 'Il y a 2 heures',
    type: 'employee',
    iconColor: '#10b981'
  },
  {
    id: 3,
    title: 'Fiches de paie générées',
    description: 'Les fiches de paie d\'Août 2026 sont prêtes pour validation.',
    time: 'Hier à 16:30',
    type: 'payroll',
    iconColor: '#8b5cf6'
  },
  {
    id: 4,
    title: 'Congé approuvé',
    description: 'Le congé de Karim Mansouri a été validé par le responsable.',
    time: 'Hier à 11:15',
    type: 'approval',
    iconColor: '#f59e0b'
  }
];
