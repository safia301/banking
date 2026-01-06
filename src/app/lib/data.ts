export type Incident = {
  id: string;
  title: string;
  date: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  location: string;
  reportedBy: string;
  description: string;
};

export const incidents: Incident[] = [
  {
    id: 'INC-001',
    title: 'Unauthorized Access in Lobby',
    date: '2024-05-20T14:30:00Z',
    status: 'Resolved',
    location: 'Main Lobby',
    reportedBy: 'Officer Miller',
    description: 'An individual was found in the main lobby after hours without proper credentials. They were escorted off the premises without incident. ID badge reader logs reviewed.',
  },
  {
    id: 'INC-002',
    title: 'Suspicious Package near West Entrance',
    date: '2024-05-21T09:15:00Z',
    status: 'In Progress',
    location: 'West Entrance',
    reportedBy: 'Officer Davis',
    description: 'A backpack was left unattended near the west entrance. The area has been cordoned off and the bomb disposal unit has been notified. CCTV is being reviewed.',
  },
  {
    id: 'INC-003',
    title: 'Fire Alarm Activation - 3rd Floor',
    date: '2024-05-22T11:05:00Z',
    status: 'Pending',
    location: '3rd Floor, East Wing',
    reportedBy: 'Admin',
    description: 'A fire alarm was triggered on the 3rd floor. Initial reports suggest it might be a false alarm due to dust from construction. An officer is en route to investigate.',
  },
  {
    id: 'INC-004',
    title: 'Missing Laptop from Office 404',
    date: '2024-05-22T16:00:00Z',
    status: 'In Progress',
    location: 'Office 404',
    reportedBy: 'Jane Doe',
    description: 'Employee reported a company-issued laptop missing from their desk. Last seen at approximately 12:00 PM. Reviewing access logs and CCTV footage for the 4th floor.',
  },
  {
    id: 'INC-005',
    title: 'Parking Garage Gate Malfunction',
    date: '2024-05-23T08:00:00Z',
    status: 'Resolved',
    location: 'Parking Garage Level 2',
    reportedBy: 'Officer Rodriguez',
    description: 'The exit gate on P2 was stuck in the open position. Maintenance was called and has repaired the gate mechanism. No security breaches detected.',
  },
  {
    id: 'INC-006',
    title: 'Verbal Altercation in Cafeteria',
    date: '2024-05-23T12:45:00Z',
    status: 'Pending',
    location: 'Main Cafeteria',
    reportedBy: 'Admin',
    description: 'Reports of a heated argument between two employees in the cafeteria. A security officer is needed to de-escalate the situation.',
  },
];
