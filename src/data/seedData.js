// Seed data shared by the React app (offline fallback) and the server (MongoDB seeding).

export const initialAchievements = [
  {
    id: 'ach1',
    title: 'NAAC A++ Accreditation Renewed',
    description: 'Our institution has successfully renewed its NAAC A++ accreditation, reaffirming our commitment to academic excellence in business and commerce studies.',
    date: '2026-03-15',
    category: 'Accreditation',
    postedBy: 'admin',
    createdAt: '2026-03-15T10:00:00Z'
  },
  {
    id: 'ach2',
    title: 'National Commerce & Case Study Championship - First Place',
    description: 'Our students won the National Case Study Challenge held at SRCC Delhi, competing against 500+ teams from elite business schools.',
    date: '2026-04-20',
    category: 'Competition',
    postedBy: 'admin',
    createdAt: '2026-04-20T14:30:00Z'
  },
  {
    id: 'ach3',
    title: 'Bloomberg Terminal Hub Inauguration',
    description: 'A state-of-the-art financial markets simulation lab equipped with 12 Bloomberg Terminals was inaugurated to enhance hands-on investment research.',
    date: '2026-05-01',
    category: 'Infrastructure',
    postedBy: 'admin',
    createdAt: '2026-05-01T09:00:00Z'
  }
];

export const initialPosts = [
  {
    id: 'post1',
    authorId: 'demo-alumni-1',
    authorName: 'Priya Sharma',
    authorBatch: '2018',
    content: 'Thrilled to share that I have been promoted to Investment Banking Vice President at Goldman Sachs! Grateful to our business faculty for laying the foundation.',
    status: 'approved',
    createdAt: '2026-05-10T08:00:00Z',
    approvedAt: '2026-05-10T10:00:00Z'
  },
  {
    id: 'post2',
    authorId: 'demo-alumni-2',
    authorName: 'Rahul Mehta',
    authorBatch: '2020',
    content: 'Looking for commerce mentees interested in Corporate Taxation and GST Audit. Happy to guide final year students through CA and CFA preparation.',
    status: 'approved',
    createdAt: '2026-05-12T14:00:00Z',
    approvedAt: '2026-05-12T15:30:00Z'
  }
];

export const initialPendingProfiles = [
  {
    id: 'pp1',
    name: 'Anita Desai',
    email: 'anita.desai@gmail.com',
    batch: '2019',
    dob: '1997-08-15',
    profession: 'Corporate Auditor',
    company: 'Deloitte',
    phone: '9876543210',
    linkedin: 'linkedin.com/in/anitadesai',
    bio: 'Audit and compliance professional with 5+ years of experience in statutory audits and financial reporting.',
    status: 'pending',
    submittedAt: '2026-05-18T11:00:00Z'
  },
  {
    id: 'pp2',
    name: 'Vikram Singh',
    email: 'vikram.s@outlook.com',
    batch: '2021',
    dob: '1999-03-22',
    profession: 'Investment Analyst',
    company: 'Ernst & Young',
    phone: '8765432109',
    linkedin: 'linkedin.com/in/vikramsingh',
    bio: 'Equity research analyst passionate about value investing and portfolio valuation.',
    status: 'pending',
    submittedAt: '2026-05-19T09:30:00Z'
  }
];

export const initialAlumniList = [
  {
    id: 'al1',
    name: 'Priya Sharma',
    email: 'priya@goldman.com',
    role: 'alumni',
    dob: new Date().toISOString().split('T')[0],
    college: 'Start Smart College of Commerce',
    degree: 'B.Com Accounts & Finance',
    fieldOfStudy: 'Financial Analysis',
    eduStartYear: '2015',
    eduEndYear: '2018',
    batch: '2018',
    profession: 'IB Vice President',
    company: 'Goldman Sachs',
    linkedin: 'https://linkedin.com/in/priyasharmapremium',
    skills: 'Valuation, M&A, Equity Research',
    bio: 'Investment Banking VP at Goldman Sachs. Gladly mentors final-year students on investment portfolios and valuation frameworks.'
  },
  {
    id: 'al2',
    name: 'Rahul Mehta',
    email: 'rahul@kpmg.com',
    role: 'alumni',
    dob: '1998-12-25',
    college: 'Start Smart College of Commerce',
    degree: 'B.Com Honors',
    fieldOfStudy: 'Auditing and Assurance',
    eduStartYear: '2017',
    eduEndYear: '2020',
    batch: '2020',
    profession: 'Audit Partner',
    company: 'KPMG',
    linkedin: 'https://linkedin.com/in/rahulmehtacagst',
    skills: 'Taxation, Auditing, GST Compliance',
    bio: 'CA and Audit Partner at KPMG. Offers audit readiness guides, tax advice, and CA exam preparation paths.'
  },
  {
    id: 'al3',
    name: 'Sneha Reddy',
    email: 'sneha@pwc.com',
    role: 'alumni',
    dob: new Date().toISOString().split('T')[0],
    college: 'Start Smart College of Commerce',
    degree: 'B.Com Corporate Secretaryship',
    fieldOfStudy: 'Corporate Law',
    eduStartYear: '2014',
    eduEndYear: '2017',
    batch: '2017',
    profession: 'Tax Manager',
    company: 'PwC',
    linkedin: 'https://linkedin.com/in/snehareddytax',
    skills: 'CFA, International Taxation, Corporate Law',
    bio: 'Tax Manager at PwC, specializing in transfer pricing and cross-border taxation. Enthusiastic about mentorship.'
  },
  {
    id: 'al4',
    name: 'Arjun Patel',
    email: 'arjun@hdfc.com',
    role: 'alumni',
    dob: '1997-07-04',
    college: 'Start Smart College of Commerce',
    degree: 'M.Com Finance & Taxation',
    fieldOfStudy: 'Financial Management',
    eduStartYear: '2017',
    eduEndYear: '2019',
    batch: '2019',
    profession: 'Financial Controller',
    company: 'HDFC Bank',
    linkedin: 'https://linkedin.com/in/arjunpatelfin',
    skills: 'Treasury Management, Corporate Finance',
    bio: 'Financial Controller at HDFC Bank. Specialist in liquidity planning, retail banking, and capital structure.'
  },
  {
    id: 'al5',
    name: 'Rohith',
    email: 'rohith@ey.com',
    role: 'alumni',
    dob: '2004-05-21',
    college: 'Start Smart College of Commerce',
    degree: 'B.Com Professional Accounting',
    fieldOfStudy: 'Accounting Systems',
    eduStartYear: '2023',
    eduEndYear: '2026',
    batch: '2026',
    profession: 'Chartered Accountant',
    company: 'Ernst & Young',
    linkedin: 'https://linkedin.com/in/rohithcaey',
    skills: 'Financial Accounting, Audit, IFRS',
    bio: 'Newly qualified CA working at EY. Eager to help final year students crack CA finals.'
  },
  {
    id: 'al6',
    name: 'Anita Desai',
    email: 'anita.desai@deloitte.com',
    role: 'alumni',
    dob: '1997-08-15',
    college: 'Start Smart College of Commerce',
    degree: 'BBA Finance',
    fieldOfStudy: 'Audit & Compliance',
    eduStartYear: '2016',
    eduEndYear: '2019',
    batch: '2019',
    profession: 'Senior Corporate Auditor',
    company: 'Deloitte',
    linkedin: 'https://linkedin.com/in/anitadesaiaudit',
    skills: 'Statutory Audit, Compliance, Risk Management',
    bio: 'Audit and compliance partner with 5+ years of experience in statutory audits.'
  },
  {
    id: 'al7',
    name: 'Vikram Singh',
    email: 'vikram.singh@ey.com',
    role: 'alumni',
    dob: '1999-03-22',
    college: 'Start Smart College of Commerce',
    degree: 'MBA Financial Management',
    fieldOfStudy: 'Investment Analysis',
    eduStartYear: '2019',
    eduEndYear: '2021',
    batch: '2021',
    profession: 'Senior Investment Analyst',
    company: 'Ernst & Young',
    linkedin: 'https://linkedin.com/in/vikramsinghpe',
    skills: 'Equity Research, Portfolio Valuation, M&A',
    bio: 'Equity research analyst passionate about value investing and portfolio valuation.'
  },
  {
    id: 'al8',
    name: 'Meera Iyer',
    email: 'meera.iyer@jpmorgan.com',
    role: 'alumni',
    dob: '1998-11-12',
    college: 'Start Smart College of Commerce',
    degree: 'B.Com Honors',
    fieldOfStudy: 'Treasury & Wealth Management',
    eduStartYear: '2015',
    eduEndYear: '2018',
    batch: '2018',
    profession: 'Treasury Manager',
    company: 'JP Morgan Chase',
    linkedin: 'https://linkedin.com/in/meeraiyertreasury',
    skills: 'Cash Management, FX Risk, Asset Valuation',
    bio: 'Treasury Manager at JPMC. Experienced in liquidity forecasting and foreign exchange risk management.'
  },
  {
    id: 'al9',
    name: 'Kabir Malhotra',
    email: 'kabir@pwc.com',
    role: 'alumni',
    dob: '2000-04-10',
    college: 'Start Smart College of Commerce',
    degree: 'B.Com Accounts & Finance',
    fieldOfStudy: 'Indirect Taxes',
    eduStartYear: '2019',
    eduEndYear: '2022',
    batch: '2022',
    profession: 'Senior Tax Associate',
    company: 'PwC',
    linkedin: 'https://linkedin.com/in/kabirmalhotrapwc',
    skills: 'GST, Corporate Taxation, Auditing',
    bio: 'Tax consultant focusing on corporate tax restructuring and audit readiness.'
  },
  {
    id: 'al10',
    name: 'Tanvi Joshi',
    email: 'tanvi.joshi@mckinsey.com',
    role: 'alumni',
    dob: '1998-09-02',
    college: 'Start Smart College of Commerce',
    degree: 'M.Com Finance',
    fieldOfStudy: 'Strategic Business Management',
    eduStartYear: '2018',
    eduEndYear: '2020',
    batch: '2020',
    profession: 'Management Consultant',
    company: 'McKinsey & Company',
    linkedin: 'https://linkedin.com/in/tanvijoshipartner',
    skills: 'Strategy Consulting, Corporate Finance, Business Case Studies',
    bio: 'Strategic advisor helping Fortune 500 companies optimize capital structure and scale operations.'
  },
  {
    id: 'al11',
    name: 'Rohan Goel',
    email: 'rohan.goel@blackstone.com',
    role: 'alumni',
    dob: '1999-06-25',
    college: 'Start Smart College of Commerce',
    degree: 'B.Com Honors',
    fieldOfStudy: 'Asset Management',
    eduStartYear: '2018',
    eduEndYear: '2021',
    batch: '2021',
    profession: 'Private Equity Associate',
    company: 'Blackstone Group',
    linkedin: 'https://linkedin.com/in/rohangoelequity',
    skills: 'Leveraged Buyouts, Valuation, Private Equity',
    bio: 'PE professional. Guide students on financial modeling, business valuation, and investment theses.'
  },
  {
    id: 'al12',
    name: 'Ananya Gupta',
    email: 'ananya.gupta@unilever.com',
    role: 'alumni',
    dob: '1998-05-18',
    college: 'Start Smart College of Commerce',
    degree: 'BBA Finance',
    fieldOfStudy: 'Corporate Strategy',
    eduStartYear: '2017',
    eduEndYear: '2020',
    batch: '2020',
    profession: 'Commercial Finance Partner',
    company: 'Unilever',
    linkedin: 'https://linkedin.com/in/ananyaguptacorp',
    skills: 'Budgeting, FMCG Finance, Cost Analysis',
    bio: 'Overseeing financial planning and commercial strategy for major food and beverage brands at Unilever.'
  },
  {
    id: 'al13',
    name: 'Shreyas Nair',
    email: 'shreyas.student@commerce.edu',
    role: 'student',
    dob: '2005-02-14',
    college: 'Start Smart College of Commerce',
    degree: 'B.Com Accounts & Finance',
    fieldOfStudy: 'Accounting Systems',
    eduStartYear: '2024',
    eduEndYear: '2027',
    batch: '2027',
    profession: 'Undergraduate Student',
    company: 'Start Smart College of Commerce',
    linkedin: 'https://linkedin.com/in/shreyasnairtest',
    skills: 'Financial Auditing, Valuation',
    bio: 'Commerce undergraduate student eager to connect with industry experts and CA mentors.'
  },
  {
    id: 'al14',
    name: 'Divya Pillai',
    email: 'divya.student@commerce.edu',
    role: 'student',
    dob: '2005-08-20',
    college: 'Start Smart College of Commerce',
    degree: 'B.Com Honors',
    fieldOfStudy: 'Finance & Investments',
    eduStartYear: '2024',
    eduEndYear: '2027',
    batch: '2027',
    profession: 'Undergraduate Student',
    company: 'Start Smart College of Commerce',
    linkedin: 'https://linkedin.com/in/divyapillaicfa',
    skills: 'Case Competitions, Corporate Finance',
    bio: 'Final year B.Com student preparing for CFA Level 1. Winner of the SRCC Delhi Case Study competition.'
  },
  {
    id: 'al15',
    name: 'Karan Shah',
    email: 'karan.student@commerce.edu',
    role: 'student',
    dob: '2005-03-30',
    college: 'Start Smart College of Commerce',
    degree: 'BBA Finance',
    fieldOfStudy: 'Portfolio Management',
    eduStartYear: '2024',
    eduEndYear: '2027',
    batch: '2027',
    profession: 'Undergraduate Student',
    company: 'Start Smart College of Commerce',
    linkedin: 'https://linkedin.com/in/karanshahmarket',
    skills: 'Stock Valuations, Asset Management',
    bio: 'Aspiring fund manager active in the college Investment Club.'
  },
  {
    id: 'al16',
    name: 'Aisha Siddiqui',
    email: 'aisha.student@commerce.edu',
    role: 'student',
    dob: '2006-07-04',
    college: 'Start Smart College of Commerce',
    degree: 'B.Com Professional Accounting',
    fieldOfStudy: 'Tax Systems',
    eduStartYear: '2025',
    eduEndYear: '2028',
    batch: '2028',
    profession: 'Undergraduate Student',
    company: 'Start Smart College of Commerce',
    linkedin: 'https://linkedin.com/in/aishasiddiquitax',
    skills: 'GST, Accounting Standard Analysis',
    bio: 'Second-year commerce student interested in taxation law and statutory auditing.'
  },
  {
    id: 'al17',
    name: 'Nehal Sharma',
    email: 'nehal.student@commerce.edu',
    role: 'student',
    dob: '2004-11-22',
    college: 'Start Smart College of Commerce',
    degree: 'M.Com Finance',
    fieldOfStudy: 'International Finance',
    eduStartYear: '2025',
    eduEndYear: '2027',
    batch: '2027',
    profession: 'Graduate Student',
    company: 'Start Smart College of Commerce',
    linkedin: 'https://linkedin.com/in/nehalsharmadouble',
    skills: 'Financial Econometrics, Statistical Models',
    bio: 'Graduate commerce student analyzing macro-economic trends and international bond markets.'
  },
  {
    id: 'al18',
    name: 'Aditya Rao',
    email: 'aditya.student@commerce.edu',
    role: 'student',
    dob: '2005-09-17',
    college: 'Start Smart College of Commerce',
    degree: 'B.Com Corporate Secretaryship',
    fieldOfStudy: 'Corporate Governance',
    eduStartYear: '2024',
    eduEndYear: '2027',
    batch: '2027',
    profession: 'Undergraduate Student',
    company: 'Start Smart College of Commerce',
    linkedin: 'https://linkedin.com/in/adityaraocs',
    skills: 'Company Law, Compliance Management',
    bio: 'Preparing for Company Secretary (CS) exams alongside college courses.'
  },
  {
    id: 'al19',
    name: 'Pranav Joshi',
    email: 'pranav.student@commerce.edu',
    role: 'student',
    dob: '2006-12-05',
    college: 'Start Smart College of Commerce',
    degree: 'BBA Finance & Marketing',
    fieldOfStudy: 'Venture Capital',
    eduStartYear: '2025',
    eduEndYear: '2028',
    batch: '2028',
    profession: 'Undergraduate Student',
    company: 'Start Smart College of Commerce',
    linkedin: 'https://linkedin.com/in/pranavjoshivc',
    skills: 'Market Research, Pitch Decks',
    bio: 'Founder of the student startup incubator. Interested in fintech products.'
  },
  {
    id: 'al20',
    name: 'Ritika Sen',
    email: 'ritika.student@commerce.edu',
    role: 'student',
    dob: '2005-05-30',
    college: 'Start Smart College of Commerce',
    degree: 'B.Com Computer Applications',
    fieldOfStudy: 'Financial Software',
    eduStartYear: '2024',
    eduEndYear: '2027',
    batch: '2027',
    profession: 'Undergraduate Student',
    company: 'Start Smart College of Commerce',
    linkedin: 'https://linkedin.com/in/ritikasensql',
    skills: 'Python for Finance, Tally, SQL',
    bio: 'Bridging the gap between financial ledger management and analytics software development.'
  }
];

export const initialBroadcasts = [
  {
    id: 'bc1',
    title: 'Annual Alumni Meet 2026',
    message: 'We are excited to announce the Annual Alumni Meet on June 15, 2026 at the main campus. All alumni are cordially invited.',
    priority: 'high',
    createdAt: '2026-05-15T08:00:00Z',
    sentVia: ['email', 'whatsapp']
  }
];

export const initialEvents = [
  {
    id: 'evt1',
    title: 'Global Corporate Finance & Tax Summit 2026',
    date: '2026-06-15',
    time: '10:00 AM - 4:00 PM',
    location: 'Main Campus Auditorium',
    category: 'Summit',
    description: 'Join top financial leaders, bankers, and tax consultants for networking and career insights.',
    fee: 500,
    maxCapacity: 200,
    registrations: [],
    image: '',
    featured: true
  },
  {
    id: 'evt2',
    title: 'Homecoming Weekend & Gala Dinner',
    date: '2026-07-12',
    time: '6:30 PM Onwards',
    location: 'Grand Hall',
    category: 'Reunion',
    description: 'Celebrate with a grand gala dinner, business networking, and guest performances.',
    fee: 2000,
    maxCapacity: 150,
    registrations: [],
    image: '/events/gala_dinner.png'
  },
  {
    id: 'evt3',
    title: 'Mergers & Acquisitions Valuation Workshop',
    date: '2026-08-05',
    time: '2:00 PM - 5:00 PM',
    location: 'Virtual',
    category: 'Workshop',
    description: 'Master asset pricing and corporate evaluation techniques under industry veterans.',
    fee: 0,
    maxCapacity: 100,
    registrations: [],
    image: '/events/workshop.png'
  },
  {
    id: 'evt4',
    title: 'Alumni Investment Pitch Night',
    date: '2026-09-18',
    time: '5:00 PM - 8:00 PM',
    location: 'Finance Innovation Hub',
    category: 'Networking',
    description: 'Watch alumni founders and finance executives present projects to venture funds and angels.',
    fee: 300,
    maxCapacity: 80,
    registrations: [],
    image: ''
  }
];

export const initialAutomationSettings = {
  enabled: true,
  sendEmail: true,
  sendWhatsapp: true,
  emailSubject: 'Happy Birthday from Commerce Alumni Connect, {name}! 🎂',
  emailBody: `Dear {name},\n\nOn behalf of the Commerce Alumni Association, we wish you a fantastic and very Happy Birthday! 🎂✨\n\nWe celebrate your achievements as a {profession} at {company} and are proud to have you as part of our commerce legacy.\n\nMay the year ahead bring you closer to your professional goals, with continued growth, prosperity, and joy!\n\nBest regards,\nCommerce Alumni Connect Team`,
  whatsappTemplate: `🎉 *Happy Birthday, {name}!* 🎂\n\nOn behalf of the Commerce Alumni Association, we wish you a fantastic day filled with success, laughter, and great achievements! 🌟\n\n- Start Smart Alumni Connect Team`
};

// Jobs & referrals posted by alumni (sample data).
// `requests` holds referral requests: { userId, name, role, note, status, at }
export const initialJobs = [
  { id: 'job1', title: 'Analyst — Investment Banking', company: 'Goldman Sachs', location: 'Mumbai', mode: 'On-site', type: 'Full-time', experience: '0–2 yrs', domain: 'Investment Banking', salary: '₹18–24 LPA', referral: true, postedById: 'al1', postedByName: 'Priya Sharma', postedByBatch: '2018', postedAt: '2026-11-20T09:30:00.000Z', deadline: '2026-12-20', description: 'Join the M&A coverage team. Strong modelling and valuation basics required; CFA Level 1 is a plus.', skills: ['Financial Modelling', 'Valuation', 'Excel'], applyUrl: '', requests: [] },
  { id: 'job2', title: 'Audit Associate', company: 'KPMG', location: 'Bengaluru', mode: 'Hybrid', type: 'Full-time', experience: 'Freshers', domain: 'Audit', salary: '₹7–9 LPA', referral: true, postedById: 'al2', postedByName: 'Rahul Mehta', postedByBatch: '2020', postedAt: '2026-11-22T11:00:00.000Z', deadline: '2026-12-15', description: 'Statutory audits for listed clients. CA Inter / B.Com graduates welcome.', skills: ['Ind AS', 'Audit', 'Tally'], applyUrl: '', requests: [] },
  { id: 'job3', title: 'Tax Consultant Intern', company: 'PwC', location: 'Remote', mode: 'Remote', type: 'Internship', experience: 'Students', domain: 'Taxation', salary: '₹30k / month', referral: true, postedById: 'al3', postedByName: 'Sneha Reddy', postedByBatch: '2017', postedAt: '2026-11-24T08:15:00.000Z', deadline: '2026-12-05', description: '6-month GST & direct tax internship with a pre-placement offer track.', skills: ['GST', 'Direct Tax'], applyUrl: '', requests: [] },
  { id: 'job4', title: 'Credit Risk Analyst', company: 'HDFC Bank', location: 'Mumbai', mode: 'On-site', type: 'Full-time', experience: '1–3 yrs', domain: 'Risk & Compliance', salary: '₹10–14 LPA', referral: false, postedById: 'al4', postedByName: 'Arjun Patel', postedByBatch: '2019', postedAt: '2026-11-18T14:45:00.000Z', deadline: '2026-12-31', description: 'Retail credit underwriting and portfolio monitoring. Apply directly; happy to answer questions.', skills: ['Credit Analysis', 'SQL'], applyUrl: '', requests: [] },
  { id: 'job5', title: 'Financial Data Analyst', company: 'EY', location: 'Chennai', mode: 'Hybrid', type: 'Full-time', experience: '0–2 yrs', domain: 'Data Analytics', salary: '₹8–11 LPA', referral: true, postedById: 'al5', postedByName: 'Rohith', postedByBatch: '2026', postedAt: '2026-11-25T10:20:00.000Z', deadline: '2026-12-28', description: 'Build dashboards for finance transformation clients. Power BI and Python preferred.', skills: ['Power BI', 'Python', 'Accounting'], applyUrl: '', requests: [] },
  { id: 'job6', title: 'Equity Research Associate', company: 'JP Morgan Chase', location: 'Mumbai', mode: 'On-site', type: 'Full-time', experience: '1–2 yrs', domain: 'Equity Research', salary: '₹14–18 LPA', referral: true, postedById: 'al8', postedByName: 'Meera Iyer', postedByBatch: '2018', postedAt: '2026-11-21T16:00:00.000Z', deadline: '2026-12-18', description: 'Cover Indian banks and NBFCs. Writing samples required.', skills: ['Research', 'Valuation', 'Writing'], applyUrl: '', requests: [] },
];

// Volunteering requests posted by faculty; alumni sign up (sample data).
// `signups` holds { userId, name, company, batch, status: 'pending' | 'confirmed', at }
export const initialVolunteering = [
  { id: 'vol1', kind: 'Guest Lecture', title: 'Guest lecture: Life in Investment Banking', date: '2026-12-12', time: '11:00', mode: 'On campus', location: 'Convocation Auditorium', slots: 2, description: 'A 45-minute talk for final-year B.Com students on IB roles, hours and how to break in, followed by Q&A.', postedById: 'faculty', postedByName: 'Commerce Department', postedByRole: 'professor', postedAt: '2026-11-20T10:00:00.000Z', signups: [] },
  { id: 'vol2', kind: 'Mock Interviews', title: 'Mock interviews for placement week', date: '2026-12-18', time: '14:00', mode: 'Online', location: 'Google Meet', slots: 8, description: 'Take 3–4 twenty-minute mock interviews for students preparing for Big 4 and banking placements.', postedById: 'faculty', postedByName: 'Placement Cell', postedByRole: 'professor', postedAt: '2026-11-22T09:00:00.000Z', signups: [] },
  { id: 'vol3', kind: 'Competition Judge', title: 'Judge: Inter-college Case Competition', date: '2027-01-09', time: '10:00', mode: 'On campus', location: 'Business School Block', slots: 3, description: 'Judge the finals of the annual finance case competition. Case pack shared a week before.', postedById: 'faculty', postedByName: 'Finance Club', postedByRole: 'professor', postedAt: '2026-11-24T12:00:00.000Z', signups: [] },
];

// Interview experiences written by alumni (sample data). `helpful` = ids who found it useful
export const initialInterviews = [
  { id: 'int1', company: 'Goldman Sachs', role: 'Analyst, IBD', year: '2018', rounds: 4, difficulty: 'Hard', outcome: 'Offer', mode: 'Campus', content: 'Online test (aptitude + accounting), then two technical rounds on valuation (DCF, comps) and a superday with a fit interview and a case. They cared a lot about why IB and walking through a deal I had read about.', tips: 'Know three recent Indian M&A deals cold. Practise a DCF walkthrough out loud.', postedById: 'al1', authorId: 'al1', authorName: 'Priya Sharma', authorBatch: '2018', createdAt: '2026-10-02T10:00:00.000Z', helpful: [] },
  { id: 'int2', company: 'KPMG', role: 'Audit Associate', year: '2020', rounds: 3, difficulty: 'Medium', outcome: 'Offer', mode: 'Off-campus', content: 'Written test on accounting standards and a short essay, then a technical interview on Ind AS 115 and audit procedures, and an HR round.', tips: 'Revise revenue recognition and be ready to explain one internship task in detail.', postedById: 'al2', authorId: 'al2', authorName: 'Rahul Mehta', authorBatch: '2020', createdAt: '2026-10-15T10:00:00.000Z', helpful: [] },
  { id: 'int3', company: 'PwC', role: 'Tax Intern', year: '2017', rounds: 2, difficulty: 'Easy', outcome: 'Offer', mode: 'Campus', content: 'A GST basics quiz followed by a conversational interview with a manager about my coursework and why tax.', tips: 'Read the latest GST council changes before the interview.', postedById: 'al3', authorId: 'al3', authorName: 'Sneha Reddy', authorBatch: '2017', createdAt: '2026-11-01T10:00:00.000Z', helpful: [] },
];

// Upcoming events (sample data), added so the Events page always has
// something scheduled. Seeded once when no future events exist.
export const upcomingSampleEvents = [
  { id: 'evt_up1', title: 'Year-End Alumni Networking Night', date: '2026-12-12', time: '6:30 PM - 9:30 PM', location: 'Alumni Lounge, Main Campus', category: 'Networking', description: 'Meet alumni from every batch over dinner. Bring your cards — recruiters from five alumni firms are attending.', fee: 0, maxCapacity: 180, registrations: [], image: '/events/networking.png', featured: true },
  { id: 'evt_up2', title: 'Budget 2027: Tax Changes Explained', date: '2026-12-19', time: '11:00 AM - 1:00 PM', location: 'Virtual (Zoom)', category: 'Workshop', description: 'Alumni tax partners from EY and PwC walk through what the new budget means for businesses and salaried professionals.', fee: 0, maxCapacity: 300, registrations: [], image: '/events/workshop.png' },
  { id: 'evt_up3', title: 'FinTech & AI in Finance Summit', date: '2027-01-16', time: '10:00 AM - 5:00 PM', location: 'Convocation Auditorium', category: 'Summit', description: 'Founders and CFOs from the alumni network on payments, lending and AI in audit. Includes a startup pitch session.', fee: 750, maxCapacity: 400, registrations: [], image: '/events/tech_summit.png' },
  { id: 'evt_up4', title: 'Class of 2017: 10-Year Reunion', date: '2027-02-06', time: '7:00 PM Onwards', location: 'Grand Hall', category: 'Reunion', description: 'A decade since graduation. Dinner, a campus walk and the yearbook slideshow. Partners welcome.', fee: 1500, maxCapacity: 220, registrations: [], image: '/events/gala_dinner.png' },
  { id: 'evt_up5', title: 'Women in Finance Leadership Retreat', date: '2027-03-06', time: '9:30 AM - 4:30 PM', location: 'Lonavala Retreat Centre', category: 'Workshop', description: 'A one-day retreat with senior alumnae on leadership, negotiation and returning to work after a break.', fee: 1200, maxCapacity: 60, registrations: [], image: '/events/leadership_retreat.png' },
];
