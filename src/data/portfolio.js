// Semua konten website ada di file ini. Edit di sini, komponen otomatis ikut berubah.

// Helper agar path aset tetap benar jika di-deploy dengan `base` (GitHub Pages).
export const asset = (path) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

export const profile = {
  name: 'Zidane Ramadhan',
  initial: 'Zidane',
  headline:
    'Energy Systems Engineering Student at Telkom University',
  location: 'Bandung, Jawa Barat, Indonesia',
  email: 'ramadhanzidane7715@gmail.com',
  linkedin: 'https://www.linkedin.com/in/zidane-ramadhan-950572303/',
  cv: '/cv-zidane-ramadhan.pdf',
  heroPhoto: '/images/zidane-hero.jpg',
  formalPhoto: '/images/zidane-formal.jpeg',
  availability: 'Available for Engineering Internship',
  badge: 'Energy Systems • Battery Tech • Embedded IoT',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
];

export const heroStats = [
  { value: '222', label: 'Applicants Evaluated' },
  { value: '88', label: 'Assistants Coordinated' },
  { value: '5', label: 'Active Roles in 2026' },
];

// Path ikon 24x24 (stroke) untuk logo afiliasi monokrom.
export const affiliations = [
  { name: 'Telkom University', icon: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18Z M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8Z' },
  { name: 'Battery Assembly Laboratory', icon: 'M3 8h15v8H3Z M18 10.5h3v3h-3Z M6 10.5v3 M9 10.5v3' },
  { name: 'Basic Computing (Daskom) Laboratory', icon: 'M4 5h16v14H4Z M7 10l3 2-3 2 M12 15h5' },
  { name: 'KMSE', icon: 'M13 2 5 13h6l-1 9 8-11h-6Z' },
];

export const about = {
  title: 'Building dependable energy systems, one cell and one circuit at a time.',
  paragraphs: [
    'I am a class-of-2024 Energy Systems Engineering student at Telkom University with a growing focus on battery systems and electrical power. In the Battery Assembly Laboratory I help design monitoring and automation systems for battery research, and I ran the electrical simulation for an electric go-kart in MATLAB/Simulink.',
    'Beyond the lab bench I coordinate people as well as circuits: I lead lab assistants, chaired a recruitment process of 222 applicants, and track program delivery at KMSE. I am now looking for an internship in electrical maintenance for power generation.',
  ],
  facts: [
    { label: 'Based in', value: 'Bandung, Indonesia' },
    { label: 'Studying', value: 'B.Eng. Energy Systems Engineering, Telkom University' },
    { label: 'Focus', value: 'Battery systems, power analysis, embedded monitoring' },
    { label: 'Looking for', value: 'Internship in power plant electrical maintenance' },
  ],
};

export const projects = [
  {
    id: 'power-system',
    art: 'power',
    title: 'Power System & Contingency Analysis',
    kicker: 'ETAP 21.0.1C • IEEE 14-Bus',
    summary:
      'Case study of the IEEE 14-bus network in ETAP: 98.56% system efficiency, a 25% overload scenario and N-1 contingency analysis.',
    metrics: [
      { value: '98.56%', label: 'System efficiency' },
      { value: '25%', label: 'Overload scenario' },
      { value: 'N-1', label: 'Contingency analysis' },
    ],
    overview:
      'A power system study built on the standard IEEE 14-bus test network, modeled and simulated in ETAP 21.0.1C. The study checks how the network behaves under normal operation, under an overloaded condition and when a single element is lost.',
    highlights: [
      'Modeled the IEEE 14-bus network in ETAP 21.0.1C.',
      'Evaluated overall system efficiency, which reached 98.56%.',
      'Analyzed a 25% overload condition and its effect on the network.',
      'Ran N-1 contingency analysis to test operation after losing one element.',
    ],
    stack: ['ETAP 21.0.1C', 'Load flow', 'Contingency analysis', 'IEEE 14-Bus'],
  },
  {
    id: 'battery-bms',
    art: 'battery',
    title: 'Battery Assembly & BMS Integration',
    kicker: 'Battery Assembly Laboratory',
    summary:
      'Assistant Coordinator at the Battery Assembly Laboratory, working on battery system development for electric vehicles.',
    metrics: [
      { value: '31', label: 'Assistants coordinated' },
      { value: 'C-rate', label: 'Validated vs. cell limits' },
      { value: 'EV', label: 'Go-kart electrical system' },
    ],
    overview:
      'Work across battery assembly, research support and vehicle-level simulation. In the lab I support the design of monitoring and automation systems for battery research. For the Sangkuriang EV team at PLN ICE 2026 I handled the electrical simulation of an electric go-kart.',
    highlights: [
      'Coordinate the assistant team as Assistant Coordinator at the Battery Assembly Laboratory.',
      'Support data acquisition, testing and evaluation of battery research systems.',
      'Learn battery management system (BMS) fundamentals and system-level integration.',
      'Simulate the go-kart electrical system in MATLAB/Simulink and analyze charge and discharge current (C-rate) against cell limits and competition rules.',
    ],
    stack: ['MATLAB/Simulink', 'BMS basics', 'Battery assembly', 'Data acquisition'],
  },
  {
    id: 'swems',
    art: 'iot',
    title: 'Embedded IoT & Energy Automation',
    kicker: 'SWEMS • ESP32',
    summary:
      'Smart Water Energy Management System on ESP32 with ultrasonic and flow sensors, dry-running protection and Blynk monitoring.',
    metrics: [
      { value: 'ESP32', label: 'Controller' },
      { value: '2', label: 'Sensor types' },
      { value: 'Blynk', label: 'Remote monitoring' },
    ],
    overview:
      'SWEMS (Smart Water Energy Management System) monitors and protects a water pumping setup. An ESP32 reads water level and flow, protects the pump from running dry and reports to a Blynk dashboard so energy and water use can be followed remotely.',
    highlights: [
      'ESP32 firmware written in C.',
      'Ultrasonic sensor for water level and flow sensor for water movement.',
      'Dry-running protection to keep the pump from running without water.',
      'Remote monitoring through the Blynk platform.',
    ],
    stack: ['ESP32', 'C', 'Ultrasonic sensor', 'Flow sensor', 'Blynk'],
  },
  {
    id: 'leadership',
    art: 'leadership',
    wide: true,
    title: 'Technical Leadership & Operations',
    kicker: 'Battery Lab • Daskom • KMSE',
    summary:
      'Leading 31 assistants at the Battery Laboratory and coordinating 88 assistants and 222 applicants at the Daskom Laboratory.',
    metrics: [
      { value: '31', label: 'Battery Lab assistants' },
      { value: '88', label: 'Daskom assistants' },
      { value: '222 → 45', label: 'Applicants to selected' },
    ],
    overview:
      'Engineering work depends on people and process as much as on circuits. These roles cover running teams, hiring and tracking delivery.',
    highlights: [
      'Lead 31 assistants at the Battery Laboratory.',
      'Led the annual recruitment at Basic Computing Laboratory (Daskom): coordinated 88 assistants across seven divisions and evaluated 222 applicants until 45 candidates were selected.',
      'Mentor students in C programming and help them solve practicum problems.',
      'At KMSE, monitor whether each department follows its timeline and work plan, and record progress, obstacles and interim budget absorption.',
    ],
    stack: ['Team coordination', 'Recruitment', 'Program monitoring', 'Mentoring'],
  },
  {
    id: 'stack',
    art: 'skills',
    wide: true,
    title: 'Simulation & Engineering Stack',
    kicker: 'Tools',
    summary:
      'The tools behind the projects: ETAP, MATLAB/Simulink, ESP32 with C, MQTT and AutoCAD.',
    metrics: [
      { value: '5', label: 'Core tools' },
      { value: 'Python', label: 'Scripting' },
      { value: 'Web', label: 'Dashboards' },
    ],
    overview:
      'A toolset that covers power system analysis, battery and electrical simulation, embedded firmware and device messaging, plus drawing for electrical design.',
    highlights: [
      'ETAP: load flow, overload and contingency studies.',
      'MATLAB/Simulink: electrical and battery system simulation.',
      'ESP32 and C: firmware for sensing and protection.',
      'MQTT: messaging between embedded devices and dashboards.',
      'AutoCAD: electrical drawing.',
      'Python and web fundamentals for scripting and simple dashboards.',
    ],
    stack: ['ETAP', 'MATLAB/Simulink', 'ESP32 / C', 'MQTT', 'AutoCAD', 'Python'],
  },
];

export const experience = [
  {
    period: '2026 – Present',
    role: 'Assistant Coordinator',
    org: 'Battery Assembly Laboratory',
    points: [
      'Coordinate 31 assistants and support research as a member of the Systems division.',
      'Help design monitoring and automation systems for battery research and lab projects.',
      'Support data collection, testing and evaluation, and study BMS fundamentals and system-level integration.',
    ],
  },
  {
    period: '2025 – Present',
    role: 'Lab Assistant & Recruitment Chair',
    org: 'Basic Computing Laboratory (Daskom)',
    points: [
      'Led annual recruitment: 88 lab assistants, seven divisions, 222 applicants evaluated and 45 candidates selected.',
      'Mentor students on C programming concepts and practicum problems.',
    ],
  },
  {
    period: '2026',
    role: 'Electrical & Simulation Team Member',
    org: 'Sangkuriang EV, PLN ICE 2026',
    points: [
      'Handled the electric go-kart electrical system simulation in MATLAB/Simulink.',
      'Analyzed charge and discharge current (C-rate) and validated it against cell limits and competition regulations.',
    ],
  },
  {
    period: '2026 – Present',
    role: 'Staff, Monitoring & Evaluation Department',
    org: 'KMSE (Energy Systems Student Family)',
    points: [
      'Make sure every department runs its programs on schedule and according to the bylaws and work guidelines.',
      'Record program progress, obstacles and interim budget absorption.',
    ],
  },
  {
    period: '2025 & 2026',
    role: 'Stage Manager',
    org: 'PKKMB Energy Systems Engineering',
    points: [
      'Coordinated the event flow and kept all stage activity on schedule.',
      'Acted as the communication hub between committee, performers and technical team.',
    ],
  },
];

export const education = [
  {
    period: '2024 – 2028',
    title: 'B.Eng. Energy Systems Engineering',
    org: 'Telkom University, School of Electrical Engineering',
    note: 'Focus on sustainable energy systems, with a growing interest in battery and electrical systems.',
  },
  {
    period: '2021 – 2024',
    title: 'Science Track (MIPA)',
    org: 'SMAN 15 Bandung',
    note: 'Active in school activities and team projects.',
  },
];

export const recognition = [
  { type: 'Award', title: '3rd Place, Novel U 2025' },
  { type: 'Award', title: 'SREssay 2024' },
  { type: 'Certification', title: 'Dicoding Academy certifications' },
];

export const contact = {
  title: 'Looking for an engineer who works across batteries, power systems and embedded code?',
  text: 'I am open to internship opportunities in electrical maintenance for power generation. Send a message and I will reply.',
};
