export const stateMetrics = [
  { state: 'Andhra Pradesh', activeProjects: 47, grade: 'A', disputes: 12, completion: 68 },
  { state: 'Telangana', activeProjects: 33, grade: 'B', disputes: 9, completion: 54 },
  { state: 'Maharashtra', activeProjects: 61, grade: 'B', disputes: 21, completion: 47 },
  { state: 'Karnataka', activeProjects: 29, grade: 'A', disputes: 6, completion: 72 },
  { state: 'Tamil Nadu', activeProjects: 38, grade: 'C', disputes: 24, completion: 39 },
]

export const districtMetrics = [
  { district: 'Krishna', project: 'NH-48 Widening', progress: 68, sla: 'On track' },
  { district: 'Guntur', project: 'Metro Corridor Ph-2', progress: 41, sla: 'At risk' },
  { district: 'Vizianagaram', project: 'Irrigation Canal Extension', progress: 82, sla: 'On track' },
]

export const approvalQueue = [
  { id: 'CASE-1042', parcel: 'SY-221/A, Ibrahimpatnam', risk: 'High', status: 'Pending', daysOpen: 18 },
  { id: 'CASE-1043', parcel: 'SY-98/B, Mangalagiri', risk: 'Medium', status: 'Pending', daysOpen: 7 },
  { id: 'CASE-1044', parcel: 'SY-44, Tadepalli', risk: 'Low', status: 'Pending', daysOpen: 2 },
]

export const piaProjects = [
  { code: 'NH48-W', name: 'NH-48 Widening', totalLand: 240, acquiredLand: 163, status: 'In Progress' },
  { code: 'MET-P2', name: 'Metro Corridor Ph-2', totalLand: 88, acquiredLand: 36, status: 'In Progress' },
]

export const landowners = [
  { name: 'K. Ramesh', parcel: 'SY-221/A', ownership: 100, compensation: 1840000, status: 'Paid' },
  { name: 'P. Lakshmi', parcel: 'SY-98/B', ownership: 50, compensation: 920000, status: 'Pending' },
]

export const fieldQueue = [
  { task: 'GPS boundary verification', parcel: 'SY-44, Tadepalli', priority: 'High', due: '2 days' },
  { task: 'Photo evidence upload', parcel: 'SY-221/A, Ibrahimpatnam', priority: 'Medium', due: '5 days' },
]

export const citizenParcels = [
  { parcel: 'SY-221/A', project: 'NH-48 Widening', stage: 'Award Declared', compensation: 1840000 },
]

export const featureHighlights = [
  {
    key: 'gis',
    title: 'Live GIS Mapping',
    blurb: 'Every parcel plotted on OpenStreetMap tiles with real-time status colour coding.',
    image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=60',
  },
  {
    key: 'dashboards',
    title: 'Role-based Dashboards',
    blurb: 'Central, State, District, PIA, Field and Citizen each see exactly what they need.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=60',
  },
  {
    key: 'compensation',
    title: 'Automated Compensation',
    blurb: 'Fairness-engine checks flag under-market awards before approval.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=60',
  },
  {
    key: 'vault',
    title: 'Document Vault',
    blurb: 'Notices, award orders and photos stored per-case with full audit trail.',
    image: 'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=800&q=60',
  },
]

export const portals = [
  {
    role: 'central' as const,
    name: 'Central Government',
    path: '/central',
    blurb: 'National command center with state-by-state grading.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=60',
  },
  {
    role: 'state' as const,
    name: 'State Government',
    path: '/state',
    blurb: 'District performance grid and escalation tracking.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=60',
  },
  {
    role: 'collector' as const,
    name: 'District / Collector',
    path: '/collector',
    blurb: 'Risk-scored approvals queue and GIS acquisition map.',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=60',
  },
  {
    role: 'pia' as const,
    name: 'Project Implementing Agency',
    path: '/pia',
    blurb: 'Project, parcel and landowner management in one place.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=60',
  },
  {
    role: 'field' as const,
    name: 'Field Officer',
    path: '/field',
    blurb: 'Verification queue with GPS-tagged inspection forms.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=60',
  },
  {
    role: 'citizen' as const,
    name: 'Citizen / Landowner',
    path: '/citizen',
    blurb: 'Track your land, timeline and compensation status.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=60',
  },
]
