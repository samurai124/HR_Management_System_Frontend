// Mock data for RH Management System Frontend

export const mockStats = {
  totalEmployees: 148,
  totalEmployeesTrend: '+12%',
  activeLeaves: 8,
  activeLeavesTrend: '-3%',
  monthlyPayroll: 284500,
  payrollTrend: '+4.5%',
  openPositions: 9,
  openPositionsTrend: '+2 new',
  attendanceRate: '96.4%',
  pendingApprovals: 6,
  onTimeClockIns: 142,
  lateClockIns: 6,
};

export const mockCompanies = [
  { id: 1, name: 'Nexus Corp Global', code: 'NCG', email: 'hr@nexuscorp.com', phone: '+1 454 544 8558', country: 'United States', employees_count: 85 },
  { id: 2, name: 'Apex Digital Solutions', code: 'ADS', email: 'contact@apexdigital.io', phone: '+33 1 42 68 55 00', country: 'France', employees_count: 42 },
  { id: 3, name: 'Vanguard Innovations', code: 'VGI', email: 'info@vanguard.co.uk', phone: '+44 20 7946 0912', country: 'United Kingdom', employees_count: 21 },
];

export const mockDepartments = [
  { id: 1, name: 'Human Resources', code: 'HR', company_id: 1, company_name: 'Nexus Corp Global', manager_name: 'Amanda Montgomery', employees_count: 12, budget: '$450,000' },
  { id: 2, name: 'Engineering & Tech', code: 'ENG', company_id: 1, company_name: 'Nexus Corp Global', manager_name: 'Zachary Gomez', employees_count: 54, budget: '$1,800,000' },
  { id: 3, name: 'Marketing & Growth', code: 'MKT', company_id: 1, company_name: 'Nexus Corp Global', manager_name: 'Max Allison', employees_count: 24, budget: '$650,000' },
  { id: 4, name: 'Finance & Operations', code: 'FIN', company_id: 2, company_name: 'Apex Digital Solutions', manager_name: 'Lester Holland', employees_count: 18, budget: '$920,000' },
  { id: 5, name: 'Sales & Customer Success', code: 'SLS', company_id: 2, company_name: 'Apex Digital Solutions', manager_name: 'Richard Gregory', employees_count: 40, budget: '$1,200,000' },
];

export const mockEmployees = [
  {
    id: 1,
    employee_code: 'EMP-1001',
    first_name: 'Zachary',
    last_name: 'Gomez',
    full_name: 'Zachary Gomez',
    email: 'zachary.gomez@nexuscorp.com',
    phone: '+1 454 544 85 58',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    company_name: 'Nexus Corp Global',
    department_name: 'Engineering & Tech',
    designation: 'VP of Engineering',
    employment_type: 'Full-Time',
    joining_date: '2022-03-15',
    status: 'Active',
    base_salary: 145000,
    manager_id: null,
    projects_count: 21,
    flag: 'https://flagcdn.com/w20/us.png'
  },
  {
    id: 2,
    employee_code: 'EMP-1002',
    first_name: 'Amanda',
    last_name: 'Montgomery',
    full_name: 'Amanda Montgomery',
    email: 'amanda.m@nexuscorp.com',
    phone: '+44 20 7946 0912',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    company_name: 'Nexus Corp Global',
    department_name: 'Human Resources',
    designation: 'Head of People Operations',
    employment_type: 'Full-Time',
    joining_date: '2021-06-01',
    status: 'Active',
    base_salary: 128000,
    manager_id: null,
    projects_count: 15,
    flag: 'https://flagcdn.com/w20/gb.png'
  },
  {
    id: 3,
    employee_code: 'EMP-1003',
    first_name: 'Lester',
    last_name: 'Holland',
    full_name: 'Lester Holland',
    email: 'lester.h@apexdigital.io',
    phone: '+33 1 42 68 55 00',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    company_name: 'Apex Digital Solutions',
    department_name: 'Finance & Operations',
    designation: 'Chief Financial Officer',
    employment_type: 'Full-Time',
    joining_date: '2020-01-10',
    status: 'Active',
    base_salary: 160000,
    manager_id: null,
    projects_count: 18,
    flag: 'https://flagcdn.com/w20/fr.png'
  },
  {
    id: 4,
    employee_code: 'EMP-1004',
    first_name: 'Max',
    last_name: 'Allison',
    full_name: 'Max Allison',
    email: 'max.allison@nexuscorp.com',
    phone: '+1 312 555 0199',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    company_name: 'Nexus Corp Global',
    department_name: 'Marketing & Growth',
    designation: 'Marketing Director',
    employment_type: 'Full-Time',
    joining_date: '2023-01-20',
    status: 'On Leave',
    base_salary: 110000,
    manager_id: 1,
    projects_count: 12,
    flag: 'https://flagcdn.com/w20/us.png'
  },
  {
    id: 5,
    employee_code: 'EMP-1005',
    first_name: 'Richard',
    last_name: 'Gregory',
    full_name: 'Richard Gregory',
    email: 'richard.g@apexdigital.io',
    phone: '+1 212 555 0177',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    company_name: 'Apex Digital Solutions',
    department_name: 'Sales & Customer Success',
    designation: 'Senior Sales Lead',
    employment_type: 'Full-Time',
    joining_date: '2022-11-05',
    status: 'Active',
    base_salary: 95000,
    manager_id: 3,
    projects_count: 28,
    flag: 'https://flagcdn.com/w20/us.png'
  },
  {
    id: 6,
    employee_code: 'EMP-1006',
    first_name: 'Clifford',
    last_name: 'Caldwell',
    full_name: 'Clifford Caldwell',
    email: 'clifford.c@nexuscorp.com',
    phone: '+1 415 555 0134',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    company_name: 'Nexus Corp Global',
    department_name: 'Engineering & Tech',
    designation: 'Senior Full Stack Engineer',
    employment_type: 'Full-Time',
    joining_date: '2023-04-12',
    status: 'Active',
    base_salary: 120000,
    manager_id: 1,
    projects_count: 14,
    flag: 'https://flagcdn.com/w20/us.png'
  },
  {
    id: 7,
    employee_code: 'EMP-1007',
    first_name: 'Sophia',
    last_name: 'Martinez',
    full_name: 'Sophia Martinez',
    email: 'sophia.m@vanguard.co.uk',
    phone: '+44 161 496 0123',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    company_name: 'Vanguard Innovations',
    department_name: 'Human Resources',
    designation: 'Talent Acquisition Manager',
    employment_type: 'Full-Time',
    joining_date: '2023-08-01',
    status: 'Active',
    base_salary: 88000,
    manager_id: 2,
    projects_count: 9,
    flag: 'https://flagcdn.com/w20/gb.png'
  }
];

export const mockOrgChart = {
  id: 1,
  name: 'Zachary Gomez',
  title: 'VP of Engineering',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  department: 'Engineering & Tech',
  children: [
    {
      id: 6,
      name: 'Clifford Caldwell',
      title: 'Senior Full Stack Engineer',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
      department: 'Engineering & Tech',
      children: [
        {
          id: 101,
          name: 'Sarah Jenkins',
          title: 'Frontend Developer',
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
          department: 'Engineering & Tech'
        },
        {
          id: 102,
          name: 'David Chen',
          title: 'Backend Developer',
          avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
          department: 'Engineering & Tech'
        }
      ]
    },
    {
      id: 4,
      name: 'Max Allison',
      title: 'Marketing Director',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      department: 'Marketing & Growth',
      children: []
    }
  ]
};

export const mockAttendance = [
  {
    id: 101,
    employee_name: 'Zachary Gomez',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    date: '2026-08-11',
    clock_in: '08:52 AM',
    clock_out: '05:30 PM',
    work_hours: '8h 38m',
    status: 'On Time',
    location: 'Office - NYC HQ',
    ip_address: '192.168.1.45'
  },
  {
    id: 102,
    employee_name: 'Amanda Montgomery',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    date: '2026-08-11',
    clock_in: '09:05 AM',
    clock_out: '06:00 PM',
    work_hours: '8h 55m',
    status: 'On Time',
    location: 'Office - London HQ',
    ip_address: '192.168.2.12'
  },
  {
    id: 103,
    employee_name: 'Lester Holland',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    date: '2026-08-11',
    clock_in: '09:42 AM',
    clock_out: '--:--',
    work_hours: 'In Progress',
    status: 'Late',
    location: 'Remote (Home)',
    ip_address: '82.124.95.10'
  },
  {
    id: 104,
    employee_name: 'Richard Gregory',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    date: '2026-08-11',
    clock_in: '08:45 AM',
    clock_out: '05:15 PM',
    work_hours: '8h 30m',
    status: 'On Time',
    location: 'Office - Paris',
    ip_address: '192.168.3.88'
  },
  {
    id: 105,
    employee_name: 'Clifford Caldwell',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    date: '2026-08-11',
    clock_in: '09:00 AM',
    clock_out: '05:45 PM',
    work_hours: '8h 45m',
    status: 'On Time',
    location: 'Office - NYC HQ',
    ip_address: '192.168.1.104'
  }
];

export const mockLeaveTypes = [
  { id: 1, name: 'Paid Annual Leave', max_days: 25, is_paid: true, color: 'bg-blue-500' },
  { id: 2, name: 'Sick Leave', max_days: 12, is_paid: true, color: 'bg-red-500' },
  { id: 3, name: 'Remote Work / WFH', max_days: 30, is_paid: true, color: 'bg-indigo-500' },
  { id: 4, name: 'Maternity / Paternity Leave', max_days: 90, is_paid: true, color: 'bg-purple-500' },
  { id: 5, name: 'Unpaid Leave', max_days: 15, is_paid: false, color: 'bg-gray-500' },
];

export const mockLeaveBalances = [
  { id: 1, employee_name: 'Zachary Gomez', annual_used: 5, annual_total: 25, sick_used: 1, sick_total: 12, wfh_used: 12, wfh_total: 30 },
  { id: 2, employee_name: 'Amanda Montgomery', annual_used: 8, annual_total: 25, sick_used: 0, sick_total: 12, wfh_used: 5, wfh_total: 30 },
  { id: 3, employee_name: 'Max Allison', annual_used: 14, annual_total: 25, sick_used: 4, sick_total: 12, wfh_used: 18, wfh_total: 30 },
];

export const mockLeaveRequests = [
  {
    id: 201,
    employee_name: 'Max Allison',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    leave_type: 'Paid Annual Leave',
    start_date: '2026-08-15',
    end_date: '2026-08-22',
    days_count: 6,
    reason: 'Summer family vacation trip to Spain.',
    status: 'Pending',
    created_at: '2026-08-09'
  },
  {
    id: 202,
    employee_name: 'Amanda Montgomery',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    leave_type: 'Sick Leave',
    start_date: '2026-08-04',
    end_date: '2026-08-05',
    days_count: 2,
    reason: 'Medical checkup and flu recovery.',
    status: 'Approved',
    created_at: '2026-08-03'
  },
  {
    id: 203,
    employee_name: 'Lester Holland',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    leave_type: 'Remote Work / WFH',
    start_date: '2026-08-18',
    end_date: '2026-08-19',
    days_count: 2,
    reason: 'Home internet installation and repairs.',
    status: 'Pending',
    created_at: '2026-08-10'
  },
  {
    id: 204,
    employee_name: 'Sophia Martinez',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    leave_type: 'Unpaid Leave',
    start_date: '2026-07-20',
    end_date: '2026-07-22',
    days_count: 3,
    reason: 'Personal emergency matters.',
    status: 'Rejected',
    created_at: '2026-07-15'
  }
];

export const mockPayrollRuns = [
  { id: 301, month: 'August 2026', title: 'Global Payroll Aug 2026', total_employees: 148, gross_amount: 284500, tax_amount: 54100, net_amount: 230400, status: 'Processing', executed_at: '2026-08-10' },
  { id: 302, month: 'July 2026', title: 'Global Payroll Jul 2026', total_employees: 146, gross_amount: 279800, tax_amount: 53200, net_amount: 226600, status: 'Completed', executed_at: '2026-07-28' },
  { id: 303, month: 'June 2026', title: 'Global Payroll Jun 2026', total_employees: 142, gross_amount: 272000, tax_amount: 51600, net_amount: 220400, status: 'Completed', executed_at: '2026-06-27' },
];

export const mockPayslips = [
  { id: 401, employee_name: 'Zachary Gomez', employee_code: 'EMP-1001', designation: 'VP of Engineering', month: 'August 2026', base_salary: 12083, allowances: 1500, bonuses: 2000, deductions: 2800, net_pay: 12783, status: 'Generated' },
  { id: 402, employee_name: 'Amanda Montgomery', employee_code: 'EMP-1002', designation: 'Head of People', month: 'August 2026', base_salary: 10666, allowances: 1200, bonuses: 1500, deductions: 2400, net_pay: 10966, status: 'Generated' },
  { id: 403, employee_name: 'Lester Holland', employee_code: 'EMP-1003', designation: 'CFO', month: 'August 2026', base_salary: 13333, allowances: 1800, bonuses: 2500, deductions: 3200, net_pay: 14433, status: 'Generated' },
  { id: 404, employee_name: 'Clifford Caldwell', employee_code: 'EMP-1006', designation: 'Senior Full Stack', month: 'August 2026', base_salary: 10000, allowances: 800, bonuses: 1000, deductions: 2100, net_pay: 9700, status: 'Generated' },
];

export const mockGoals = [
  { id: 501, title: 'Upgrade Core HR Microservices Infrastructure', owner: 'Zachary Gomez', department: 'Engineering & Tech', category: 'Tech Lead', progress: 85, target_date: '2026-09-30', status: 'In Progress' },
  { id: 502, title: 'Hire 8 Senior Engineers & Product Designers', owner: 'Amanda Montgomery', department: 'Human Resources', category: 'Recruitment', progress: 62, target_date: '2026-08-31', status: 'In Progress' },
  { id: 503, title: 'Launch Q3 Enterprise Marketing Campaign', owner: 'Max Allison', department: 'Marketing & Growth', category: 'Growth', progress: 95, target_date: '2026-08-20', status: 'Completed' },
  { id: 504, title: 'Automate Monthly Payroll Tax Compliance Checks', owner: 'Lester Holland', department: 'Finance & Operations', category: 'Finance', progress: 40, target_date: '2026-10-15', status: 'In Progress' },
];

export const mockReviewCycles = [
  { id: 601, title: 'Q2 2026 Mid-Year Performance Assessment', period: 'Q2 2026', status: 'Active', participants: 145, completion_rate: '78%' },
  { id: 602, title: 'Q1 2026 Performance Review Cycle', period: 'Q1 2026', status: 'Completed', participants: 142, completion_rate: '100%' },
];

export const mockJobOpenings = [
  { id: 701, title: 'Senior Full Stack Developer (React & Laravel)', department: 'Engineering & Tech', location: 'Remote / NYC', type: 'Full-Time', salary_range: '$110k - $145k', candidates_count: 24, status: 'Active' },
  { id: 702, title: 'HR Business Partner & Compliance Lead', department: 'Human Resources', location: 'London, UK', type: 'Full-Time', salary_range: '£65k - £80k', candidates_count: 14, status: 'Active' },
  { id: 703, title: 'Product Marketing Manager', department: 'Marketing & Growth', location: 'Paris, France', type: 'Full-Time', salary_range: '€70k - €85k', candidates_count: 18, status: 'Active' },
  { id: 704, title: 'Financial Controller', department: 'Finance & Operations', location: 'NYC HQ', type: 'Full-Time', salary_range: '$125k - $150k', candidates_count: 8, status: 'On Hold' },
];

export const mockCandidates = [
  { id: 801, name: 'Elena Rostova', email: 'elena.rostova@gmail.com', job_title: 'Senior Full Stack Developer', stage: 'Interview', rating: 4.8, applied_date: '2026-08-01', phone: '+1 555 019 4432' },
  { id: 802, name: 'Marcus Vance', email: 'm.vance@techdev.io', job_title: 'Senior Full Stack Developer', stage: 'Screening', rating: 4.2, applied_date: '2026-08-05', phone: '+44 7700 900077' },
  { id: 803, name: 'Chloe Laurent', email: 'chloe.laurent@paris.fr', job_title: 'Product Marketing Manager', stage: 'Offer', rating: 4.9, applied_date: '2026-07-28', phone: '+33 6 12 34 56 78' },
  { id: 804, name: 'Jonathan Reed', email: 'jreed@talent.com', job_title: 'HR Business Partner', stage: 'Applied', rating: 3.8, applied_date: '2026-08-09', phone: '+1 555 012 3987' },
  { id: 805, name: 'Sarah Connor', email: 's.connor@cyber.io', job_title: 'Senior Full Stack Developer', stage: 'Hired', rating: 5.0, applied_date: '2026-07-15', phone: '+1 415 555 9900' },
];

export const mockAnnouncements = [
  {
    id: 901,
    title: '🎉 Q3 Global All-Hands Meeting & Product Roadmap Preview',
    content: 'Join us this Thursday at 3:00 PM EST for our quarterly company-wide meeting. We will celebrate team milestones and outline our strategic vision for the rest of 2026.',
    author: 'Amanda Montgomery',
    category: 'Event',
    created_at: '2026-08-09 10:30 AM',
    pinned: true
  },
  {
    id: 902,
    title: '🏥 Updated Health Insurance & Benefits Portal Available',
    content: 'We have upgraded our employee benefits portal with improved healthcare options, wellness allowances, and instant reimbursement requests.',
    author: 'HR Operations',
    category: 'Policy',
    created_at: '2026-08-05 02:15 PM',
    pinned: false
  },
  {
    id: 903,
    title: '⚡ Security Reminder: Enable 2FA on All Internal Accounts',
    content: 'Please ensure multi-factor authentication (2FA) is active on your company email, GitHub, and HR account before August 25th.',
    author: 'IT Security Team',
    category: 'Urgent',
    created_at: '2026-08-01 09:00 AM',
    pinned: true
  }
];

export const mockAuditLogs = [
  { id: 1001, user: 'Amanda Montgomery', action: 'Approved Leave Request #202 for Amanda Montgomery', ip: '192.168.2.12', timestamp: '2026-08-11 14:22:10' },
  { id: 1002, user: 'Zachary Gomez', action: 'Clocked In (Office - NYC HQ)', ip: '192.168.1.45', timestamp: '2026-08-11 08:52:04' },
  { id: 1003, user: 'Lester Holland', action: 'Executed Payroll Run #301 (August 2026)', ip: '192.168.3.88', timestamp: '2026-08-10 16:45:30' },
  { id: 1004, user: 'Amanda Montgomery', action: 'Moved Candidate Elena Rostova to "Interview" Stage', ip: '192.168.2.12', timestamp: '2026-08-09 11:18:40' },
  { id: 1005, user: 'System Administrator', action: 'Updated Global Department Budget allocations', ip: '127.0.0.1', timestamp: '2026-08-08 09:00:00' },
];
