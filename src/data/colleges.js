export const colleges = [
  {
    id: 'college-1',
    name: 'Delhi University - St. Stephen\'s College',
    state: 'Delhi',
    city: 'New Delhi',
    programs: [
      { name: 'B.A. Economics', stream: 'Arts', eligibility: '12th with 75%+', cutoff: 95.5 },
      { name: 'B.Sc. Physics', stream: 'Science', eligibility: '12th PCM with 80%+', cutoff: 92.3 },
      { name: 'B.A. English', stream: 'Arts', eligibility: '12th with 70%+', cutoff: 89.7 }
    ],
    facilities: { hostel: true, labs: true, library: true, sports: true },
    rating: 4.8,
    contact: { phone: '011-2766-7451', email: 'admissions@ststephens.edu' },
    mapUrl: 'https://maps.google.com/?q=St+Stephens+College+Delhi'
  },
  {
    id: 'college-2',
    name: 'Mumbai University - Elphinstone College',
    state: 'Maharashtra',
    city: 'Mumbai',
    programs: [
      { name: 'B.Com', stream: 'Commerce', eligibility: '12th Commerce with 60%+', cutoff: 87.2 },
      { name: 'B.A. Political Science', stream: 'Arts', eligibility: '12th with 55%+', cutoff: 82.5 },
      { name: 'B.Sc. Chemistry', stream: 'Science', eligibility: '12th PCM with 65%+', cutoff: 85.8 }
    ],
    facilities: { hostel: false, labs: true, library: true, sports: false },
    rating: 4.3,
    contact: { phone: '022-2266-0532', email: 'info@elphinstone.edu' },
    mapUrl: 'https://maps.google.com/?q=Elphinstone+College+Mumbai'
  },
  {
    id: 'college-3',
    name: 'Bangalore University - Mount Carmel College',
    state: 'Karnataka',
    city: 'Bangalore',
    programs: [
      { name: 'B.Com (Hons)', stream: 'Commerce', eligibility: '12th Commerce with 70%+', cutoff: 91.5 },
      { name: 'B.Sc. Computer Science', stream: 'Science', eligibility: '12th PCM with 75%+', cutoff: 94.2 },
      { name: 'B.A. Psychology', stream: 'Arts', eligibility: '12th with 65%+', cutoff: 88.3 }
    ],
    facilities: { hostel: true, labs: true, library: true, sports: true },
    rating: 4.6,
    contact: { phone: '080-2299-5834', email: 'admissions@mcc.edu.in' },
    mapUrl: 'https://maps.google.com/?q=Mount+Carmel+College+Bangalore'
  },
  {
    id: 'college-4',
    name: 'Calcutta University - Presidency University',
    state: 'West Bengal',
    city: 'Kolkata',
    programs: [
      { name: 'B.A. History', stream: 'Arts', eligibility: '12th with 65%+', cutoff: 86.7 },
      { name: 'B.Sc. Mathematics', stream: 'Science', eligibility: '12th PCM with 70%+', cutoff: 89.5 },
      { name: 'B.A. Bengali', stream: 'Arts', eligibility: '12th with 60%+', cutoff: 83.2 }
    ],
    facilities: { hostel: true, labs: true, library: true, sports: false },
    rating: 4.4,
    contact: { phone: '033-2241-1850', email: 'info@presidency.edu.in' },
    mapUrl: 'https://maps.google.com/?q=Presidency+University+Kolkata'
  },
  {
    id: 'college-5',
    name: 'Chennai University - Loyola College',
    state: 'Tamil Nadu',
    city: 'Chennai',
    programs: [
      { name: 'B.Sc. Physics', stream: 'Science', eligibility: '12th PCM with 75%+', cutoff: 92.8 },
      { name: 'B.Com', stream: 'Commerce', eligibility: '12th Commerce with 65%+', cutoff: 88.5 },
      { name: 'B.A. English Literature', stream: 'Arts', eligibility: '12th with 70%+', cutoff: 90.2 }
    ],
    facilities: { hostel: true, labs: true, library: true, sports: true },
    rating: 4.7,
    contact: { phone: '044-2817-8200', email: 'admissions@loyolacollege.edu' },
    mapUrl: 'https://maps.google.com/?q=Loyola+College+Chennai'
  },
  {
    id: 'college-6',
    name: 'Pune University - Fergusson College',
    state: 'Maharashtra',
    city: 'Pune',
    programs: [
      { name: 'B.A. Economics', stream: 'Arts', eligibility: '12th with 70%+', cutoff: 87.5 },
      { name: 'B.Sc. Botany', stream: 'Science', eligibility: '12th PCB with 65%+', cutoff: 84.8 },
      { name: 'B.Com', stream: 'Commerce', eligibility: '12th Commerce with 60%+', cutoff: 85.3 }
    ],
    facilities: { hostel: false, labs: true, library: true, sports: true },
    rating: 4.2,
    contact: { phone: '020-2601-5552', email: 'principal@fergusson.edu' },
    mapUrl: 'https://maps.google.com/?q=Fergusson+College+Pune'
  },
  {
    id: 'college-7',
    name: 'Hyderabad University - Osmania University',
    state: 'Telangana',
    city: 'Hyderabad',
    programs: [
      { name: 'B.Tech Computer Science', stream: 'Science', eligibility: '12th PCM with 80%+', cutoff: 95.2 },
      { name: 'B.Com (Hons)', stream: 'Commerce', eligibility: '12th Commerce with 70%+', cutoff: 89.8 },
      { name: 'B.A. Sociology', stream: 'Arts', eligibility: '12th with 60%+', cutoff: 82.7 }
    ],
    facilities: { hostel: true, labs: true, library: true, sports: true },
    rating: 4.5,
    contact: { phone: '040-2709-8000', email: 'info@osmania.ac.in' },
    mapUrl: 'https://maps.google.com/?q=Osmania+University+Hyderabad'
  },
  {
    id: 'college-8',
    name: 'Jaipur University - Rajasthan College',
    state: 'Rajasthan',
    city: 'Jaipur',
    programs: [
      { name: 'B.A. Political Science', stream: 'Arts', eligibility: '12th with 55%+', cutoff: 79.5 },
      { name: 'B.Sc. Chemistry', stream: 'Science', eligibility: '12th PCM with 65%+', cutoff: 83.8 },
      { name: 'B.Com', stream: 'Commerce', eligibility: '12th Commerce with 60%+', cutoff: 81.2 }
    ],
    facilities: { hostel: true, labs: false, library: true, sports: true },
    rating: 4.0,
    contact: { phone: '0141-261-1563', email: 'admissions@rajcollege.edu' },
    mapUrl: 'https://maps.google.com/?q=Rajasthan+College+Jaipur'
  },
  {
    id: 'college-9',
    name: 'Ahmedabad University - H.L. College of Commerce',
    state: 'Gujarat',
    city: 'Ahmedabad',
    programs: [
      { name: 'B.Com (CA)', stream: 'Commerce', eligibility: '12th Commerce with 70%+', cutoff: 90.5 },
      { name: 'BBA', stream: 'Commerce', eligibility: '12th any stream with 65%+', cutoff: 87.8 },
      { name: 'B.A. Economics', stream: 'Arts', eligibility: '12th with 60%+', cutoff: 84.2 }
    ],
    facilities: { hostel: false, labs: true, library: true, sports: false },
    rating: 4.1,
    contact: { phone: '079-2630-5248', email: 'info@hlcommerce.edu' },
    mapUrl: 'https://maps.google.com/?q=HL+College+Commerce+Ahmedabad'
  },
  {
    id: 'college-10',
    name: 'Lucknow University - Isabella Thoburn College',
    state: 'Uttar Pradesh',
    city: 'Lucknow',
    programs: [
      { name: 'B.A. English', stream: 'Arts', eligibility: '12th with 65%+', cutoff: 85.7 },
      { name: 'B.Sc. Home Science', stream: 'Science', eligibility: '12th any stream with 60%+', cutoff: 80.5 },
      { name: 'B.Ed', stream: 'Arts', eligibility: 'Graduation with 50%+', cutoff: 75.8 }
    ],
    facilities: { hostel: true, labs: true, library: true, sports: true },
    rating: 4.3,
    contact: { phone: '0522-223-0159', email: 'admissions@itcollege.edu' },
    mapUrl: 'https://maps.google.com/?q=Isabella+Thoburn+College+Lucknow'
  },
  {
    id: 'college-11',
    name: 'Chandigarh University - Government College',
    state: 'Punjab',
    city: 'Chandigarh',
    programs: [
      { name: 'B.Sc. Physics', stream: 'Science', eligibility: '12th PCM with 70%+', cutoff: 88.5 },
      { name: 'B.A. History', stream: 'Arts', eligibility: '12th with 60%+', cutoff: 81.3 },
      { name: 'B.Com', stream: 'Commerce', eligibility: '12th Commerce with 65%+', cutoff: 86.7 }
    ],
    facilities: { hostel: true, labs: true, library: true, sports: true },
    rating: 4.4,
    contact: { phone: '0172-274-6200', email: 'info@gcchd.ac.in' },
    mapUrl: 'https://maps.google.com/?q=Government+College+Chandigarh'
  },
  {
    id: 'college-12',
    name: 'Bhubaneswar University - Ravenshaw University',
    state: 'Odisha',
    city: 'Bhubaneswar',
    programs: [
      { name: 'B.A. Odia', stream: 'Arts', eligibility: '12th with 55%+', cutoff: 78.2 },
      { name: 'B.Sc. Geology', stream: 'Science', eligibility: '12th PCM with 60%+', cutoff: 82.5 },
      { name: 'B.Com', stream: 'Commerce', eligibility: '12th Commerce with 60%+', cutoff: 80.8 }
    ],
    facilities: { hostel: true, labs: true, library: true, sports: false },
    rating: 4.0,
    contact: { phone: '0674-225-1644', email: 'registrar@ravenshawuniversity.ac.in' },
    mapUrl: 'https://maps.google.com/?q=Ravenshaw+University+Bhubaneswar'
  }
]