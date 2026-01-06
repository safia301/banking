export type Incident = {
  id: string;
  title: string;
  date: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  location: string;
  reportedBy: string;
  description: string;
};

// Helper function to generate a specified number of incidents for a given status
const generateIncidents = (count: number, status: 'Pending' | 'In Progress' | 'Resolved'): Incident[] => {
  const generatedIncidents: Incident[] = [];
  const baseId = status === 'Resolved' ? 1 : status === 'In Progress' ? 121 : 171;
  const titlePrefix = status === 'Resolved' ? 'Resolved Incident' : status === 'In Progress' ? 'In Progress Incident' : 'Pending Incident';
  
  for (let i = 0; i < count; i++) {
    const id = `INC-${(baseId + i).toString().padStart(3, '0')}`;
    generatedIncidents.push({
      id,
      title: `${titlePrefix} #${i + 1}`,
      date: new Date().toISOString(),
      status,
      location: `Location ${i + 1}`,
      reportedBy: 'System',
      description: `This is a generated incident for testing purposes. Status: ${status}.`,
    });
  }
  return generatedIncidents;
};


const resolvedIncidents = generateIncidents(120, 'Resolved');
const inProgressIncidents = generateIncidents(50, 'In Progress');
const pendingIncidents = generateIncidents(90, 'Pending');

// There are 40 unclassified incidents to make the total 300
const otherIncidents: Incident[] = [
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
    ...generateIncidents(36, 'Pending')
];


export const incidents: Incident[] = [
  ...resolvedIncidents,
  ...inProgressIncidents,
  ...pendingIncidents,
  ...otherIncidents
];
