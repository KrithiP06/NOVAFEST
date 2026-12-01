
export const registrationSteps = [
  {
    id: 'event',
    title: 'Event',
    description: 'Choose your mission',
  },
  {
    id: 'participant',
    title: 'Participant',
    description: 'Identify yourself',
  },
  {
    id: 'team',
    title: 'Team',
    description: 'Assemble your crew',
  },
  {
    id: 'review',
    title: 'Review',
    description: 'Prepare for launch',
  },
]

export const studyYears = [
  { value: '1', label: 'First Year' },
  { value: '2', label: 'Second Year' },
  { value: '3', label: 'Third Year' },
  { value: '4', label: 'Fourth Year' },
  { value: '5', label: 'Fifth Year' },
  { value: 'pg', label: 'Postgraduate' },
  { value: 'other', label: 'Other' },
]

export const initialParticipant = {
  fullName: '',
  email: '',
  phone: '',
  college: '',
  department: '',
  studyYear: '',
}

export function createTeamMember() {
  return {
    fullName: '',
    email: '',
    phone: '',
    college: '',
    department: '',
    studyYear: '',
  }
}

export function createInitialRegistration() {
  return {
    eventId: '',
    participant: { ...initialParticipant },
    teamName: '',
    teamSize: 1,
    members: [],
    acceptedRules: false,
  }
}

export const registrationLimits = {
  fullName: { min: 2, max: 80 },
  email: { max: 254 },
  phone: { digits: 10 },
  college: { min: 2, max: 150 },
  department: { min: 2, max: 100 },
  teamName: { min: 2, max: 60 },
}

export const registrationSubmission = {
  enabled: false,
  endpoint: '/api/registrations',
}

export function getRegistrationSteps(event) {
  return registrationSteps.filter(
    (step) =>
      step.id !== 'team' ||
      event?.participationType === 'Team'
  )
}
