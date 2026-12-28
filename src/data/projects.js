import jobAnalytics from '../assets/images/projects/job-portal/analytics.webp';
import jobDemand from '../assets/images/projects/job-portal/demand-report.webp';
import jobHome from '../assets/images/projects/job-portal/home.webp';
import voterDashboard from '../assets/images/projects/voter-registration/dashboard.webp';
import voterDevice from '../assets/images/projects/voter-registration/fingerprint-device.webp';
import voterHome from '../assets/images/projects/voter-registration/home.webp';
import waterBarangays from '../assets/images/projects/water-system/barangay-registry.webp';
import waterDashboard from '../assets/images/projects/water-system/dashboard.webp';
import waterMobile from '../assets/images/projects/water-system/mobile-login.webp';

// The first image of each project is its cover.
// Optional fields, shown only when filled in: role, demoUrl, demoNote, codeUrl, note.
export const projects = [
  {
    slug: 'water-system',
    title: 'Pio Duran Water Supply System',
    type: 'Admin website and consumer mobile app',
    summary: 'Manages water customers, meter readings, billing and payments, with a mobile app for consumers.',
    problem:
      'A water office has to keep customer records, monthly readings, bills and payments consistent with each other, while consumers need a way to see what they owe.',
    solution:
      'An admin website brings those records into one place, and a mobile app lets consumers view their bills, payments, consumption and notices.',
    features: [
      'Customer registration, profiles and account activation',
      'Monthly meter readings and bill generation',
      'Full or partial payments with printable receipts',
      'Reports on paid and unpaid accounts and consumption by barangay',
      'Customer import and export through Excel',
      'Consumer app for bills, payment history, notifications and feedback',
    ],
    tech: ['JavaScript', 'Node.js', 'Express', 'MySQL / MariaDB', 'React Native', 'Expo'],
    role: null,
    demoUrl: 'https://pioduranwater.tech/',
    demoNote: 'The live site opens on the staff sign-in page.',
    codeUrl: null,
    images: [
      { src: waterDashboard, width: 1280, height: 806, alt: 'Water system dashboard with customer, billing and collection totals and two charts', caption: 'Admin dashboard' },
      { src: waterBarangays, width: 1280, height: 806, alt: 'Barangay registry listing service areas and their customer counts', caption: 'Barangay registry' },
      { src: waterMobile, width: 591, height: 1280, alt: 'Sign-in screen of the consumer mobile app', caption: 'Consumer app' },
    ],
  },
  {
    slug: 'voter-registration',
    title: 'Pio Duran Voter Registration System',
    type: 'Web and Android application with biometric capture',
    summary: 'Handles local voter registration applications online, offline and in person, including fingerprints and signatures.',
    problem:
      'Voter registration combines forms, document checks and in-person biometrics, and applicants may not always have an internet connection.',
    solution:
      'Applicants can apply online or save an application offline. Staff review it, send status updates by SMS, then capture fingerprints and signatures at the office.',
    features: [
      'Online, offline and walk-in applications',
      'Application status lookup by reference number',
      'Fingerprint capture through a custom ESP8266 device',
      'Electronic signature capture on an Android device',
      'SMS notifications for application updates',
      'Registration analytics and printable PDF reports',
    ],
    tech: ['Python', 'Django', 'Django REST Framework', 'Bootstrap', 'Capacitor', 'ESP8266'],
    role: null,
    demoUrl: 'https://pioduranvoterregistration.com/',
    codeUrl: null,
    note: 'Academic project. This is not an official COMELEC website.',
    images: [
      { src: voterHome, width: 1280, height: 800, alt: 'Voter registration home page with the heading Your registration. Your voice. Your community.', caption: 'Applicant home page' },
      { src: voterDashboard, width: 606, height: 320, alt: 'Administrator dashboard with application totals and status charts', caption: 'Administrator dashboard' },
      { src: voterDevice, width: 445, height: 594, alt: 'Orange handheld fingerprint device with a small screen that reads Waiting for task', caption: 'Fingerprint device' },
    ],
  },
  {
    slug: 'job-portal',
    title: 'PESO Pio Duran Job Portal',
    type: 'Job application and recruitment portal',
    summary: 'Connects local job seekers and employers, with the employment office reviewing accounts and job posts.',
    problem:
      'Job seekers, employers and the public employment office each hold part of the hiring process, which makes vacancies and results hard to track.',
    solution:
      'One portal gives each group its own workspace: applicants find matching jobs, employers manage candidates, and the office approves posts and monitors hiring.',
    features: [
      'Separate applicant, employer and administrator areas',
      'Job recommendations based on skills and experience',
      'Skill suggestions detected from uploaded resumes',
      'Mobile number verification during registration',
      'Applicant assessment and hiring status tracking',
      'Reports on hires, time to hire and job demand',
    ],
    tech: ['Python', 'Django', 'MySQL', 'JavaScript', 'Tesseract OCR', 'ReportLab'],
    role: null,
    demoUrl: 'https://pioduranjobportal.com/',
    codeUrl: null,
    note: 'Academic project. Figures in the screenshots are sample data.',
    images: [
      { src: jobHome, width: 1280, height: 800, alt: 'Job portal home page with the heading Your next chapter starts here', caption: 'Home page' },
      { src: jobAnalytics, width: 1146, height: 769, alt: 'Charts of applications, hires, employer accounts and most applied job categories', caption: 'Hiring analytics' },
      { src: jobDemand, width: 1280, height: 800, alt: 'Report ranking job categories by number of applications', caption: 'Job demand report' },
    ],
  },
];
