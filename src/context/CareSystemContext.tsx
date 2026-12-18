import React, { createContext, useContext, useState } from 'react';
import {
  AdmissionLead,
  BroadcastNotification,
  CampusNewsItem,
  DailyUpdate,
  DonationRecord,
  FeeRecord,
  FoodMenu,
  HealthReportUpload,
  LeadStatus,
  MedicineStatus,
  MedicineTask,
  MobilePersona,
  MonitorPlatform,
  Resident,
  ResidentMediaItem,
  Room,
  ServiceRequest,
  SosAlert,
  StaffDutyTask,
  StaffLeaveRequest,
  StaffMember,
  UploadedDocument,
  WebsitePage,
  AdminSection,
} from '../types/care';

import heroGardenImg from '../assets/images/hero_care_garden_1797487393929.jpg';
import roomSingleImg from '../assets/images/room_single_ac_1797487393104.jpg';
import roomSharingImg from '../assets/images/room_sharing_ac_1797487395509.jpg';
import residentArjunImg from '../assets/images/resident_portrait_arjun_1797487393699.jpg';
import nurseAnjaliImg from '../assets/images/nurse_portrait_priya_1797487395315.jpg';

const PUBLIC_BASE = import.meta.env.BASE_URL || '/';

export const ASSETS = {
  brandLogo: `${PUBLIC_BASE}assets/aistudio/WhatsApp_Image_2026-12-17_at_11.29.37_AM_cf20a55e.jpeg`,
  trustBanner: `${PUBLIC_BASE}assets/aistudio/WhatsApp_Image_2026-12-14_at_1.53.08_PM_f4879bb1.jpeg`,
  partnerLogo: `${PUBLIC_BASE}assets/aistudio/WhatsApp_Image_2026-12-02_at_10.43.21_AM_07f98a4f.jpeg`,
  heroGarden: heroGardenImg,
  roomSingle: roomSingleImg,
  roomSharing: roomSharingImg,
  residentArjun: residentArjunImg,
  nurseAnjali: nurseAnjaliImg,
};

const CONTACTS_STORAGE_KEY = 'krm_resident_call_contacts_v1';

export const TRUST_INFO = {
  trustName: 'KR Memorial Trust (Krishnasamy Rajalakshmi Memorial Trust)',
  tamilName: 'கிருஷ்ணசாமி இராஜலெக்ஷ்மி நினைவு அறக்கட்டளை — முதியோர் இல்லம்',
  regNo: 'Reg. No: 29/2025',
  address: '134/2, Plot No: D73, 3rd Cross Street, Sri Nagar Colony, Near Carmel Convent, Kumbakonam, Thanjavur Dist., Tamil Nadu 612001',
  phone: '+91 73971 48100',
  email: 'care@krmemorialtrust.org',
  founders: [
    { name: 'K. Madhavan, B.A., B.L.', role: 'Advocate & Managing Trustee, Kumbakonam' },
    { name: 'M. Suganthi, M.Com., MBA', role: 'Correspondent, Little Buddy International Preschool, Kumbakonam' },
  ],
};

export type AppThemeId = 'heritage' | 'saffron' | 'teal' | 'royal' | 'lotus';

export interface AppThemeConfig {
  id: AppThemeId;
  label: string;
  primary: string;
  primaryHover: string;
  accent: string;
  accentHover: string;
  secondary: string;
  canvas: string;
  soft: string;
  accentSoft: string;
}

export const APP_THEMES: AppThemeConfig[] = [
  {
    id: 'heritage',
    label: 'Green & Marigold',
    primary: '#166534',
    primaryHover: '#14532D',
    accent: '#EA580C',
    accentHover: '#C2410C',
    secondary: '#0F766E',
    canvas: '#F2F4F0',
    soft: '#ECFDF5',
    accentSoft: '#FFF7ED',
  },
  {
    id: 'saffron',
    label: 'Saffron & Gold',
    primary: '#9A3412',
    primaryHover: '#7C2D12',
    accent: '#D97706',
    accentHover: '#B45309',
    secondary: '#15803D',
    canvas: '#FDF7F1',
    soft: '#FFF7ED',
    accentSoft: '#FEF3C7',
  },
  {
    id: 'teal',
    label: 'Teal & Coral',
    primary: '#0F766E',
    primaryHover: '#115E59',
    accent: '#E11D48',
    accentHover: '#BE123C',
    secondary: '#0369A1',
    canvas: '#F0F6F6',
    soft: '#F0FDFA',
    accentSoft: '#FFF1F2',
  },
  {
    id: 'royal',
    label: 'Indigo & Amber',
    primary: '#1E3A8A',
    primaryHover: '#172554',
    accent: '#D97706',
    accentHover: '#B45309',
    secondary: '#047857',
    canvas: '#F1F4FA',
    soft: '#EFF6FF',
    accentSoft: '#FFFBEB',
  },
  {
    id: 'lotus',
    label: 'Lotus & Turquoise',
    primary: '#6B21A8',
    primaryHover: '#581C87',
    accent: '#0D9488',
    accentHover: '#0F766E',
    secondary: '#EA580C',
    canvas: '#F7F3FA',
    soft: '#FAF5FF',
    accentSoft: '#F0FDFA',
  },
];

const nowTime = () =>
  new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

const INITIAL_RESIDENTS: Resident[] = [
  {
    id: 'res-1',
    name: 'Arjun Natarajan',
    age: 74,
    gender: 'Male',
    bloodGroup: 'O+',
    roomNo: '104',
    admissionDate: '13 Apr 2025',
    healthConditions: ['Type-2 Diabetes', 'Mild Hypertension'],
    allergies: 'Sulfa Drugs',
    emergencyContact: '+91 98424 44120',
    familyName: 'Meera Natarajan',
    familyRelation: 'Daughter',
    familyPhone: '+91 98424 44120',
    partnerName: 'Meera Natarajan (Family / Partner)',
    partnerPhone: '+91 98424 44120',
    status: 'Active',
    assignedNurse: 'Anjali Sharma, RN',
    bp: '124/78 mmHg',
    sugar: '112 mg/dL',
    weight: '68 kg',
    mood: 'Cheerful',
    nextDoctorVisit: '18 Dec · 10:30 AM (Dr. Murugesan)',
    photoUrl: ASSETS.residentArjun,
    residentPresentToday: true,
  },
  {
    id: 'res-2',
    name: 'Savitri Balasubramanian',
    age: 79,
    gender: 'Female',
    bloodGroup: 'B+',
    roomNo: '102',
    admissionDate: '04 Aug 2025',
    healthConditions: ['Arthritis', 'Osteoporosis'],
    allergies: 'None',
    emergencyContact: '+91 98430 22911',
    familyName: 'Rohan Balasubramanian',
    familyRelation: 'Son',
    familyPhone: '+91 98430 22911',
    status: 'Active',
    assignedNurse: 'Anjali Sharma, RN',
    bp: '118/74 mmHg',
    sugar: '96 mg/dL',
    weight: '56 kg',
    mood: 'Calm',
    nextDoctorVisit: '18 Dec · 11:00 AM',
    residentPresentToday: true,
  },
  {
    id: 'res-3',
    name: 'Subramanian Iyer',
    age: 82,
    gender: 'Male',
    bloodGroup: 'A+',
    roomNo: '201',
    admissionDate: '19 Jan 2026',
    healthConditions: ['Cardiac Stent (2022)', 'Low Salt Diet'],
    allergies: 'Penicillin',
    emergencyContact: '+91 97864 88310',
    familyName: 'Karthik Subramanian',
    familyRelation: 'Son',
    familyPhone: '+91 97864 88310',
    status: 'Active',
    assignedNurse: 'Karthikeyan S.',
    bp: '130/82 mmHg',
    sugar: '104 mg/dL',
    weight: '63 kg',
    mood: 'Peaceful',
    nextDoctorVisit: '19 Dec · 09:45 AM',
    residentPresentToday: true,
  },
  {
    id: 'res-4',
    name: 'Kamala Venkataraman',
    age: 76,
    gender: 'Female',
    bloodGroup: 'AB+',
    roomNo: '205',
    admissionDate: '28 Nov 2025',
    healthConditions: ['Asthma', 'Mild Dementia'],
    allergies: 'Dust',
    emergencyContact: '+91 99425 11340',
    familyName: 'Nandini Venkataraman',
    familyRelation: 'Daughter',
    familyPhone: '+91 99425 11340',
    status: 'On Leave',
    assignedNurse: 'Anjali Sharma, RN',
    bp: '122/80 mmHg',
    sugar: '101 mg/dL',
    weight: '59 kg',
    mood: 'Visiting Family (Trichy)',
    nextDoctorVisit: '22 Dec · 10:00 AM',
    residentPresentToday: false,
  },
];

const INITIAL_ROOMS: Room[] = [
  {
    id: 'rm-104',
    roomNo: '104',
    floor: 'Ground Floor',
    type: 'Single Suite',
    ac: 'AC',
    capacity: 1,
    occupied: 1,
    pricePerMonth: 22500,
    status: 'Occupied',
    imageUrl: ASSETS.roomSingle,
    features: ['Attached Accessible Bath', 'Garden View', 'Emergency Call Cord', '24x7 Nursing'],
  },
  {
    id: 'rm-106',
    roomNo: '106',
    floor: 'Ground Floor',
    type: 'Single Suite',
    ac: 'AC',
    capacity: 1,
    occupied: 0,
    pricePerMonth: 22500,
    status: 'Vacant',
    imageUrl: ASSETS.roomSingle,
    features: ['Attached Accessible Bath', 'Courtyard Facing', 'Smart Nurse Bell', 'Daily Housekeeping'],
  },
  {
    id: 'rm-102',
    roomNo: '102',
    floor: '1st Floor',
    type: 'Twin Sharing',
    ac: 'AC',
    capacity: 2,
    occupied: 1,
    pricePerMonth: 16000,
    status: 'Vacant',
    imageUrl: ASSETS.roomSharing,
    features: ['Orthopedic Beds', 'Safety Grab Rails', 'Twin Wardrobes', 'Sattvic Meals Included'],
  },
  {
    id: 'rm-201',
    roomNo: '201',
    floor: '1st Floor',
    type: 'Twin Sharing',
    ac: 'Non-AC',
    capacity: 2,
    occupied: 2,
    pricePerMonth: 12500,
    status: 'Occupied',
    imageUrl: ASSETS.roomSharing,
    features: ['Cross-Ventilated Windows', 'Nurse Station Adjacent', 'Laundry Included'],
  },
  {
    id: 'rm-205',
    roomNo: '205',
    floor: '2nd Floor',
    type: 'Triple Sharing',
    ac: 'Non-AC',
    capacity: 3,
    occupied: 2,
    pricePerMonth: 10500,
    status: 'Vacant',
    imageUrl: ASSETS.roomSharing,
    features: ['Spacious Common Lounge', '24x7 Caretaker', 'All South Indian Meals & Tea'],
  },
];

const INITIAL_STAFF: StaffMember[] = [
  {
    id: 'st-1',
    staffCode: 'KRM-NUR-01',
    name: 'Anjali Sharma, RN',
    role: 'Nurse',
    phone: '+91 98422 11840',
    shift: 'Morning (07:00 – 15:00)',
    salary: 28000,
    salaryPaid: true,
    joiningDate: '10 Apr 2025',
    checkedIn: true,
    lastCheckIn: '06:54 AM',
    photoUrl: ASSETS.nurseAnjali,
  },
  {
    id: 'st-2',
    staffCode: 'KRM-CAR-02',
    name: 'Karthikeyan S.',
    role: 'Caretaker',
    phone: '+91 97891 30492',
    shift: 'Morning (07:00 – 15:00)',
    salary: 18000,
    salaryPaid: true,
    joiningDate: '15 Jun 2025',
    checkedIn: true,
    lastCheckIn: '06:58 AM',
  },
  {
    id: 'st-3',
    staffCode: 'KRM-COK-03',
    name: 'Lakshmi Ammal',
    role: 'Cook',
    phone: '+91 96551 77412',
    shift: 'Day (06:00 – 14:00)',
    salary: 19500,
    salaryPaid: false,
    joiningDate: '13 Apr 2025',
    checkedIn: true,
    lastCheckIn: '05:55 AM',
  },
  {
    id: 'st-4',
    staffCode: 'KRM-MGR-04',
    name: 'Ramesh Krishnan',
    role: 'Manager',
    phone: '+91 73971 48100',
    shift: 'General (09:00 – 18:00)',
    salary: 40000,
    salaryPaid: true,
    joiningDate: '01 Mar 2025',
    checkedIn: true,
    lastCheckIn: '08:52 AM',
  },
];

const INITIAL_LEAVE_REQUESTS: StaffLeaveRequest[] = [
  {
    id: 'lv-1',
    staffId: 'st-2',
    staffName: 'Karthikeyan S.',
    role: 'Caretaker',
    dates: '20 Dec – 21 Dec 2026',
    reason: 'Family temple function in Thanjavur',
    status: 'Pending',
  },
];

const INITIAL_MEDICINES: MedicineTask[] = [
  {
    id: 'med-1',
    residentId: 'res-1',
    residentName: 'Arjun Natarajan',
    roomNo: '104',
    medicineName: 'Metformin 500mg',
    dosage: '1 Tab after Breakfast',
    timeSlot: 'Morning',
    instructions: 'Take with warm water 15 mins after breakfast; monitor glucose.',
    prescribedBy: 'Dr. Murugesan, MD',
    status: 'Given',
    updatedAt: '08:30 AM',
  },
  {
    id: 'med-2',
    residentId: 'res-1',
    residentName: 'Arjun Natarajan',
    roomNo: '104',
    medicineName: 'Telmisartan 40mg',
    dosage: '1 Tab before Lunch',
    timeSlot: 'Afternoon',
    instructions: 'Blood pressure control; check BP before administration.',
    prescribedBy: 'Dr. Murugesan, MD',
    status: 'Pending',
  },
  {
    id: 'med-3',
    residentId: 'res-1',
    residentName: 'Arjun Natarajan',
    roomNo: '104',
    medicineName: 'Neurobion Forte',
    dosage: '1 Tab after Dinner',
    timeSlot: 'Night',
    instructions: 'Vitamin B12 support for nerve strength.',
    prescribedBy: 'Dr. Murugesan, MD',
    status: 'Pending',
  },
  {
    id: 'med-4',
    residentId: 'res-2',
    residentName: 'Savitri Balasubramanian',
    roomNo: '102',
    medicineName: 'Shelcal 500 + Vit D3',
    dosage: '1 Tab after Breakfast',
    timeSlot: 'Morning',
    instructions: 'Bone density support.',
    prescribedBy: 'Dr. Murugesan, MD',
    status: 'Given',
    updatedAt: '08:40 AM',
  },
  {
    id: 'med-5',
    residentId: 'res-3',
    residentName: 'Subramanian Iyer',
    roomNo: '201',
    medicineName: 'Atorvastatin 10mg',
    dosage: '1 Tab after Dinner',
    timeSlot: 'Night',
    instructions: 'Lipid & cardiac maintenance.',
    prescribedBy: 'Dr. Senthil Kumar',
    status: 'Pending',
  },
];

const INITIAL_HEALTH_REPORTS: HealthReportUpload[] = [
  {
    id: 'hr-1',
    residentId: 'res-1',
    title: 'HbA1c & Lipid Profile Report (Nov 2026)',
    uploadedBy: 'Meera Natarajan (Family)',
    uploadedAt: '02 Dec 2026',
    file: { name: 'Arjun_HbA1c_Nov2026.pdf', size: '412 KB', type: 'application/pdf' },
  },
];

const INITIAL_STAFF_TASKS: StaffDutyTask[] = [
  {
    id: 'tsk-1',
    residentId: 'res-1',
    residentName: 'Arjun Natarajan',
    roomNo: '104',
    title: 'Morning Medicine: Metformin 500mg',
    category: 'Medicine',
    time: '08:30 AM',
    completed: true,
  },
  {
    id: 'tsk-2',
    residentId: 'res-1',
    residentName: 'Arjun Natarajan',
    roomNo: '104',
    title: 'Diabetic Breakfast: Idli, Sambar & Sukku Coffee',
    category: 'Meal',
    time: '08:45 AM',
    completed: true,
  },
  {
    id: 'tsk-3',
    residentId: 'res-1',
    residentName: 'Arjun Natarajan',
    roomNo: '104',
    title: 'Afternoon Medicine: Telmisartan 40mg',
    category: 'Medicine',
    time: '12:30 PM',
    completed: false,
  },
  {
    id: 'tsk-4',
    residentId: 'res-1',
    residentName: 'Arjun Natarajan',
    roomNo: '104',
    title: 'Evening BP & Fasting Sugar Check',
    category: 'Vitals',
    time: '05:00 PM',
    completed: false,
  },
  {
    id: 'tsk-5',
    residentId: 'res-2',
    residentName: 'Savitri Balasubramanian',
    roomNo: '102',
    title: 'Assisted Courtyard Walk (20 mins)',
    category: 'Care',
    time: '05:30 PM',
    completed: false,
  },
];

const INITIAL_FEES: FeeRecord[] = [
  {
    id: 'fee-1',
    residentId: 'res-1',
    residentName: 'Arjun Natarajan',
    roomNo: '104',
    month: 'December 2026',
    roomRent: 15000,
    foodCharge: 5000,
    medicalCharge: 2500,
    totalAmount: 22500,
    status: 'Pending',
  },
  {
    id: 'fee-2',
    residentId: 'res-2',
    residentName: 'Savitri Balasubramanian',
    roomNo: '102',
    month: 'December 2026',
    roomRent: 10000,
    foodCharge: 4200,
    medicalCharge: 1800,
    totalAmount: 16000,
    status: 'Paid',
    paymentMethod: 'UPI',
    paidDate: '05 Dec 2026',
    receiptNo: 'KRM-REC-2084',
  },
  {
    id: 'fee-3',
    residentId: 'res-3',
    residentName: 'Subramanian Iyer',
    roomNo: '201',
    month: 'December 2026',
    roomRent: 7500,
    foodCharge: 3500,
    medicalCharge: 1500,
    totalAmount: 12500,
    status: 'Paid',
    paymentMethod: 'Bank Transfer',
    paidDate: '03 Dec 2026',
    receiptNo: 'KRM-REC-2079',
  },
];

const INITIAL_DONATIONS: DonationRecord[] = [
  {
    id: 'don-1',
    donorName: 'Venkateswaran R.',
    phone: '+91 98401 31029',
    amount: 25000,
    date: '14 Dec 2026',
    purpose: 'Medicine Fund',
    paymentMethod: 'UPI',
    receiptNo: '80G-KRM-9401',
    source: 'Website',
  },
  {
    id: 'don-2',
    donorName: 'Gayathri Sundaram',
    phone: '+91 94431 77420',
    amount: 11000,
    date: '10 Dec 2026',
    purpose: 'Food Sponsorship',
    paymentMethod: 'Card',
    receiptNo: '80G-KRM-9398',
    source: 'Website',
  },
];

const INITIAL_ADMISSIONS: AdmissionLead[] = [
  {
    id: 'lead-1',
    applicantName: 'Narasimhan Rajagopal',
    age: 77,
    gender: 'Male',
    roomPreference: 'Single Suite (AC)',
    healthCondition: 'Mild Mobility Support, Controlled BP',
    familyContact: '+91 98422 65112 (Revathi Narasimhan)',
    submittedAt: 'Today, 09:15 AM',
    source: 'Admission Form',
    status: 'New',
    notes: 'Family from Thanjavur prefers Ground floor courtyard access near Carmel Convent wing.',
    aadharFile: { name: 'Narasimhan_Aadhar_Masked.pdf', size: '320 KB', type: 'application/pdf' },
    medicalReportFile: { name: 'Narasimhan_DischargeSummary.pdf', size: '1.1 MB', type: 'application/pdf' },
  },
  {
    id: 'lead-2',
    applicantName: 'Meenakshi Sundaresan',
    age: 72,
    gender: 'Female',
    roomPreference: 'Twin Sharing (AC)',
    healthCondition: 'Healthy, Diabetic Diet',
    familyContact: '+91 94433 38491 (Prakash Sundaresan)',
    submittedAt: 'Yesterday',
    source: 'Website Enquiry',
    status: 'Visited',
    notes: 'Visited Sri Nagar Colony campus; liked Room 102.',
  },
];

const INITIAL_FOOD_MENU: FoodMenu = {
  breakfast: 'Steamed Idli, Mini Pongal, Drumstick Sambar, Coconut Chutney & Sukku Malli Coffee',
  lunch: 'Red Rice / Phulka, Keerai Kootu, Vendakkai Sambar, Rasam, Curd & Steamed Poriyal',
  snacks: 'Sundal / Roasted Makhana, Masala Tea, Papaya Slices',
  dinner: 'Soft Ragi Dosa / Vegetable Khichdi, Ash Gourd Soup & Warm Milk',
  specialDietNote: 'Zero-sugar diabetic millet options · Low-sodium & pure vegetarian kitchen.',
};

const INITIAL_UPDATES: DailyUpdate[] = [
  {
    id: 'upd-1',
    residentId: 'res-1',
    time: '08:45 AM',
    title: 'Breakfast Completed',
    detail: 'Enjoyed Steamed Idli, Sambar & warm herbal Sukku coffee in the courtyard.',
    category: 'Food',
    actor: 'Kitchen Team',
  },
  {
    id: 'upd-2',
    residentId: 'res-1',
    time: '08:30 AM',
    title: 'Morning Medicine Given',
    detail: 'Metformin 500mg administered on schedule after breakfast.',
    category: 'Medicine',
    actor: 'Anjali Sharma, RN',
  },
  {
    id: 'upd-3',
    residentId: 'res-1',
    time: '07:15 AM',
    title: 'Morning Thevaram & Pranayama',
    detail: 'Participated in 25 mins gentle breathing & devotional prayer gathering.',
    category: 'Activity',
    actor: 'Care Coordinator',
  },
];

const INITIAL_SERVICE_REQUESTS: ServiceRequest[] = [
  {
    id: 'srv-1',
    residentId: 'res-1',
    residentName: 'Arjun Natarajan',
    type: 'Special Food',
    note: 'Please include warm soaked almonds & sugar-free ragi malt on Sunday morning.',
    createdAt: 'Yesterday',
    status: 'Approved',
  },
];

const INITIAL_NOTIFICATIONS: BroadcastNotification[] = [
  {
    id: 'not-1',
    title: 'Weekly Geriatric Doctor Camp',
    message: 'Dr. Murugesan will conduct comprehensive BP, sugar & mobility reviews tomorrow 10:00 AM.',
    audience: 'All Families',
    channel: 'Push',
    sentAt: 'Today, 08:00 AM',
  },
  {
    id: 'not-2',
    title: 'Margazhi Bhajan & Kolam Morning',
    message: 'Special devotional music & filter coffee gathering in the Sri Nagar Colony courtyard.',
    audience: 'All Residents',
    channel: 'WhatsApp',
    sentAt: 'Yesterday',
  },
];

const INITIAL_MEDIA_ITEMS: ResidentMediaItem[] = [
  { id: 'v1', kind: 'Video', title: 'Kumbakonam Temple Morning Darshan & Thevaram', duration: '08:15', addedBy: 'Admin Desk' },
  { id: 'v2', kind: 'Audio', title: 'Evening Bhajans & Vishnu Sahasranamam', duration: '14:20', addedBy: 'Admin Desk' },
  { id: 'v3', kind: 'Audio', title: '1960s Evergreen Tamil & Hindi Classics', duration: '24:00', addedBy: 'Care Coordinator' },
];

const INITIAL_NEWS_ITEMS: CampusNewsItem[] = [
  {
    id: 'nw1',
    date: '16 Dec 2026',
    category: 'Campus Weather',
    title: 'Kumbakonam Weather: Pleasant 26°C Morning Breeze',
    summary: 'Ideal sunny weather for morning courtyard walking and herbal tea with friends.',
    publishedBy: 'Admin Desk',
  },
  {
    id: 'nw2',
    date: '16 Dec 2026',
    category: 'Health Camp',
    title: 'Friday Special: Free Eye & Dental Check-up at Campus',
    summary: 'Visiting specialists from Kumbakonam will check glasses and dental comfort at 10:00 AM.',
    publishedBy: 'Admin Desk',
  },
  {
    id: 'nw3',
    date: '13 Dec 2026',
    category: 'Milestone',
    title: 'New Wing Inauguration at Sri Nagar Colony',
    summary: 'Trustees K. Madhavan & M. Suganthi dedicated accessible ground-floor garden suites near Carmel Convent.',
    publishedBy: 'Trustees',
  },
];

interface CareSystemContextValue {
  monitorPlatform: MonitorPlatform;
  setMonitorPlatform: (p: MonitorPlatform) => void;
  websitePage: WebsitePage;
  setWebsitePage: (p: WebsitePage) => void;
  adminSection: AdminSection;
  setAdminSection: (s: AdminSection) => void;
  mobilePersona: MobilePersona;
  setMobilePersona: (m: MobilePersona) => void;
  familyLoggedIn: boolean;
  setFamilyLoggedIn: (v: boolean) => void;
  appTheme: AppThemeConfig;
  setAppThemeId: (id: AppThemeId) => void;

  residents: Resident[];
  rooms: Room[];
  staff: StaffMember[];
  leaveRequests: StaffLeaveRequest[];
  medicines: MedicineTask[];
  healthReports: HealthReportUpload[];
  staffTasks: StaffDutyTask[];
  fees: FeeRecord[];
  donations: DonationRecord[];
  admissions: AdmissionLead[];
  sosAlerts: SosAlert[];
  foodMenu: FoodMenu;
  dailyUpdates: DailyUpdate[];
  serviceRequests: ServiceRequest[];
  notifications: BroadcastNotification[];
  mediaItems: ResidentMediaItem[];
  newsItems: CampusNewsItem[];
  lastSyncEvent: string;

  triggerSosAlert: (residentId?: string) => void;
  resolveSosAlert: (alertId: string, resolverName: string) => void;
  toggleStaffTask: (taskId: string) => void;
  updateMedicineStatus: (medId: string, status: MedicineStatus) => void;
  addMedicine: (med: Omit<MedicineTask, 'id' | 'status'>) => void;
  logResidentVitals: (residentId: string, bp: string, sugar: string, mood: string, note: string, photoPreviewUrl?: string) => void;
  logResidentMood: (residentId: string, mood: string) => void;
  logResidentHydration: (residentId: string, glasses: number) => void;
  uploadHealthReport: (residentId: string, title: string, uploadedBy: string, file: UploadedDocument) => void;
  submitAdmissionLead: (lead: Omit<AdmissionLead, 'id' | 'submittedAt' | 'status'>) => AdmissionLead;
  updateLeadStatus: (leadId: string, status: LeadStatus) => void;
  submitDonation: (donation: Omit<DonationRecord, 'id' | 'date' | 'receiptNo'>) => DonationRecord;
  payFeeRecord: (feeId: string, method: 'UPI' | 'Card' | 'Bank Transfer' | 'Cash') => FeeRecord | undefined;
  updateFoodMenu: (menu: FoodMenu) => void;
  submitServiceRequest: (req: Omit<ServiceRequest, 'id' | 'createdAt' | 'status'>) => void;
  approveServiceRequest: (reqId: string) => void;
  toggleStaffAttendance: (staffId: string) => void;
  addStaffMember: (member: Omit<StaffMember, 'id' | 'staffCode' | 'checkedIn' | 'salaryPaid'>) => void;
  toggleStaffSalaryPaid: (staffId: string) => void;
  updateStaffShift: (staffId: string, shift: string) => void;
  submitStaffLeave: (leave: Omit<StaffLeaveRequest, 'id' | 'status'>) => void;
  updateStaffLeaveStatus: (leaveId: string, status: 'Approved' | 'Rejected') => void;
  toggleResidentAttendance: (residentId: string) => void;
  addResident: (resident: Omit<Resident, 'id'>) => void;
  updateResidentContact: (
    residentId: string,
    contact: { partnerName: string; partnerPhone: string; emergencyContact?: string }
  ) => void;
  sendBroadcastNotification: (n: Omit<BroadcastNotification, 'id' | 'sentAt'>) => void;
  addMediaItem: (item: Omit<ResidentMediaItem, 'id'>) => void;
  deleteMediaItem: (id: string) => void;
  addNewsItem: (item: Omit<CampusNewsItem, 'id' | 'date'>) => void;
  deleteNewsItem: (id: string) => void;
  resetDemo: () => void;
}

const loadStoredResidents = (): Resident[] => {
  if (typeof window === 'undefined') return INITIAL_RESIDENTS;
  try {
    const raw = window.localStorage.getItem(CONTACTS_STORAGE_KEY);
    if (!raw) return INITIAL_RESIDENTS;
    const saved = JSON.parse(raw) as Record<
      string,
      { partnerName?: string; partnerPhone?: string; emergencyContact?: string }
    >;
    return INITIAL_RESIDENTS.map((r) => {
      const hit = saved[r.id];
      if (!hit) return r;
      return {
        ...r,
        partnerName: hit.partnerName || r.partnerName || r.familyName,
        partnerPhone: hit.partnerPhone || r.partnerPhone || r.familyPhone,
        familyPhone: hit.partnerPhone || r.familyPhone,
        emergencyContact: hit.emergencyContact || hit.partnerPhone || r.emergencyContact,
      };
    });
  } catch {
    return INITIAL_RESIDENTS;
  }
};

const CareSystemContext = createContext<CareSystemContextValue | null>(null);

export const CareSystemProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [monitorPlatform, setMonitorPlatform] = useState<MonitorPlatform>('website');
  const [websitePage, setWebsitePage] = useState<WebsitePage>('home');
  const [adminSection, setAdminSection] = useState<AdminSection>('dashboard');
  const [mobilePersona, setMobilePersona] = useState<MobilePersona>('family');
  const [familyLoggedIn, setFamilyLoggedIn] = useState<boolean>(true);
  const [appThemeId, setAppThemeId] = useState<AppThemeId>('heritage');

  const appTheme = APP_THEMES.find((t) => t.id === appThemeId) || APP_THEMES[0];

  const [residents, setResidents] = useState<Resident[]>(loadStoredResidents);
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [leaveRequests, setLeaveRequests] = useState<StaffLeaveRequest[]>(INITIAL_LEAVE_REQUESTS);
  const [medicines, setMedicines] = useState<MedicineTask[]>(INITIAL_MEDICINES);
  const [healthReports, setHealthReports] = useState<HealthReportUpload[]>(INITIAL_HEALTH_REPORTS);
  const [staffTasks, setStaffTasks] = useState<StaffDutyTask[]>(INITIAL_STAFF_TASKS);
  const [fees, setFees] = useState<FeeRecord[]>(INITIAL_FEES);
  const [donations, setDonations] = useState<DonationRecord[]>(INITIAL_DONATIONS);
  const [admissions, setAdmissions] = useState<AdmissionLead[]>(INITIAL_ADMISSIONS);
  const [sosAlerts, setSosAlerts] = useState<SosAlert[]>([]);
  const [foodMenu, setFoodMenu] = useState<FoodMenu>(INITIAL_FOOD_MENU);
  const [dailyUpdates, setDailyUpdates] = useState<DailyUpdate[]>(INITIAL_UPDATES);
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>(INITIAL_SERVICE_REQUESTS);
  const [notifications, setNotifications] = useState<BroadcastNotification[]>(INITIAL_NOTIFICATIONS);
  const [mediaItems, setMediaItems] = useState<ResidentMediaItem[]>(INITIAL_MEDIA_ITEMS);
  const [newsItems, setNewsItems] = useState<CampusNewsItem[]>(INITIAL_NEWS_ITEMS);
  const [lastSyncEvent, setLastSyncEvent] = useState<string>('Kumbakonam Campus Ready · Reg. No: 29/2025');

  const triggerSosAlert = (residentId = 'res-1') => {
    const res = residents.find((r) => r.id === residentId) || residents[0];
    const existingActive = sosAlerts.find((a) => a.residentId === res.id && a.status === 'Active');
    if (existingActive) return;

    const timeStr = nowTime();
    const newAlert: SosAlert = {
      id: `sos-${Date.now()}`,
      residentId: res.id,
      residentName: res.name,
      roomNo: res.roomNo,
      triggeredAt: timeStr,
      status: 'Active',
    };
    setSosAlerts((prev) => [newAlert, ...prev]);
    setDailyUpdates((prev) => [
      {
        id: `upd-${Date.now()}`,
        residentId: res.id,
        time: timeStr,
        title: 'Emergency SOS Triggered',
        detail: `One-tap SOS pressed from Room ${res.roomNo} (Kumbakonam Campus). Nurse & Admin notified.`,
        category: 'Alert',
        actor: res.name,
      },
      ...prev,
    ]);
    setLastSyncEvent(`SOS Alert triggered from Room ${res.roomNo} — synced to Staff & Admin`);
  };

  const resolveSosAlert = (alertId: string, resolverName: string) => {
    const timeStr = nowTime();
    const target = sosAlerts.find((a) => a.id === alertId);
    setSosAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: 'Resolved', resolvedBy: resolverName } : a))
    );
    if (target) {
      setDailyUpdates((prev) => [
        {
          id: `upd-${Date.now()}`,
          residentId: target.residentId,
          time: timeStr,
          title: 'SOS Alert Resolved',
          detail: `Attended and verified safe by ${resolverName}.`,
          category: 'Vitals',
          actor: resolverName,
        },
        ...prev,
      ]);
      setLastSyncEvent(`SOS Alert resolved by ${resolverName}`);
    }
  };

  const toggleStaffTask = (taskId: string) => {
    const target = staffTasks.find((t) => t.id === taskId);
    if (!target) return;
    const nextCompleted = !target.completed;
    const timeStr = nowTime();

    setStaffTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: nextCompleted } : t))
    );

    if (target.title.includes('Telmisartan')) {
      setMedicines((prev) =>
        prev.map((m) =>
          m.medicineName.includes('Telmisartan')
            ? { ...m, status: nextCompleted ? 'Given' : 'Pending', updatedAt: nextCompleted ? timeStr : undefined }
            : m
        )
      );
    }
    if (target.title.includes('Metformin')) {
      setMedicines((prev) =>
        prev.map((m) =>
          m.medicineName.includes('Metformin')
            ? { ...m, status: nextCompleted ? 'Given' : 'Pending', updatedAt: nextCompleted ? timeStr : undefined }
            : m
        )
      );
    }

    if (nextCompleted) {
      setDailyUpdates((prev) => [
        {
          id: `upd-${Date.now()}`,
          residentId: target.residentId,
          time: timeStr,
          title: target.title,
          detail: `Completed and logged by Anjali Sharma, RN.`,
          category: target.category === 'Meal' ? 'Food' : target.category === 'Medicine' ? 'Medicine' : 'Vitals',
          actor: 'Anjali Sharma, RN',
        },
        ...prev,
      ]);
      setLastSyncEvent(`Task "${target.title}" logged — updated Family Feed & Admin`);
    }
  };

  const updateMedicineStatus = (medId: string, status: MedicineStatus) => {
    const timeStr = nowTime();
    const med = medicines.find((m) => m.id === medId);
    setMedicines((prev) =>
      prev.map((m) => (m.id === medId ? { ...m, status, updatedAt: timeStr } : m))
    );
    if (med && status === 'Given') {
      setDailyUpdates((prev) => [
        {
          id: `upd-${Date.now()}`,
          residentId: med.residentId,
          time: timeStr,
          title: `Medicine Given: ${med.medicineName}`,
          detail: `${med.dosage} administered at ${timeStr}.`,
          category: 'Medicine',
          actor: 'Admin / Nursing Desk',
        },
        ...prev,
      ]);
    }
    setLastSyncEvent(`Medicine status updated to ${status}`);
  };

  const addMedicine = (med: Omit<MedicineTask, 'id' | 'status'>) => {
    const created: MedicineTask = {
      ...med,
      id: `med-${Date.now()}`,
      status: 'Pending',
    };
    setMedicines((prev) => [created, ...prev]);
    setLastSyncEvent(`Assigned ${med.medicineName} to ${med.residentName} — visible in Resident & Family Apps`);
  };

  const logResidentVitals = (
    residentId: string,
    bp: string,
    sugar: string,
    mood: string,
    note: string,
    photoPreviewUrl?: string
  ) => {
    const timeStr = nowTime();
    setResidents((prev) =>
      prev.map((r) => (r.id === residentId ? { ...r, bp, sugar, mood } : r))
    );
    setDailyUpdates((prev) => [
      {
        id: `upd-${Date.now()}`,
        residentId,
        time: timeStr,
        title: `Vitals Checked: BP ${bp}`,
        detail: `Sugar ${sugar} · Mood: ${mood}${note ? ` — ${note}` : ''}`,
        category: 'Vitals',
        actor: 'Anjali Sharma, RN',
        photoPreviewUrl,
      },
      ...prev,
    ]);
    setLastSyncEvent(`Vitals & care report logged — visible in Family & Admin`);
  };

  const logResidentMood = (residentId: string, mood: string) => {
    const timeStr = nowTime();
    const res = residents.find((r) => r.id === residentId);
    setResidents((prev) =>
      prev.map((r) => (r.id === residentId ? { ...r, mood } : r))
    );
    setDailyUpdates((prev) => [
      {
        id: `upd-${Date.now()}`,
        residentId,
        time: timeStr,
        title: `Resident Check-In: Feeling ${mood}`,
        detail: `${res?.name || 'Resident'} shared daily mood update from Resident App.`,
        category: mood.includes('Not Well') ? 'Alert' : 'Activity',
        actor: res?.name || 'Resident',
      },
      ...prev,
    ]);
    setLastSyncEvent(`Mood check-in "${mood}" synced to Family App & Admin`);
  };

  const logResidentHydration = (residentId: string, glasses: number) => {
    const res = residents.find((r) => r.id === residentId);
    setLastSyncEvent(`${res?.name || 'Resident'} logged ${glasses}/8 glasses of water today`);
  };

  const uploadHealthReport = (
    residentId: string,
    title: string,
    uploadedBy: string,
    file: UploadedDocument
  ) => {
    const created: HealthReportUpload = {
      id: `hr-${Date.now()}`,
      residentId,
      title,
      uploadedBy,
      uploadedAt: `Today, ${nowTime()}`,
      file,
    };
    setHealthReports((prev) => [created, ...prev]);
    setLastSyncEvent(`Medical report "${file.name}" uploaded — synced to Admin Health Desk`);
  };

  const submitAdmissionLead = (lead: Omit<AdmissionLead, 'id' | 'submittedAt' | 'status'>): AdmissionLead => {
    const created: AdmissionLead = {
      ...lead,
      id: `lead-${Date.now()}`,
      submittedAt: `Today, ${nowTime()}`,
      status: 'New',
    };
    setAdmissions((prev) => [created, ...prev]);
    setLastSyncEvent(`New ${lead.source} from ${lead.applicantName} (with uploaded docs) added to Admin Leads`);
    return created;
  };

  const updateLeadStatus = (leadId: string, status: LeadStatus) => {
    setAdmissions((prev) => prev.map((l) => (l.id === leadId ? { ...l, status } : l)));
    setLastSyncEvent(`Admission lead marked as ${status}`);
  };

  const submitDonation = (donation: Omit<DonationRecord, 'id' | 'date' | 'receiptNo'>): DonationRecord => {
    const created: DonationRecord = {
      ...donation,
      id: `don-${Date.now()}`,
      date: '16 Dec 2026',
      receiptNo: `80G-KRM-${Math.floor(9405 + Math.random() * 500)}`,
    };
    setDonations((prev) => [created, ...prev]);
    setLastSyncEvent(`₹${donation.amount.toLocaleString('en-IN')} donation (${donation.source || 'Online'}) added to Admin Ledger`);
    return created;
  };

  const payFeeRecord = (feeId: string, method: 'UPI' | 'Card' | 'Bank Transfer' | 'Cash') => {
    let updated: FeeRecord | undefined;
    const receiptNo = `KRM-REC-${Math.floor(2090 + Math.random() * 800)}`;
    setFees((prev) =>
      prev.map((f) => {
        if (f.id === feeId) {
          updated = {
            ...f,
            status: 'Paid',
            paymentMethod: method,
            paidDate: '16 Dec 2026',
            receiptNo,
          };
          return updated;
        }
        return f;
      })
    );
    setLastSyncEvent(`Monthly bill paid via ${method} — Receipt ${receiptNo} generated`);
    return updated;
  };

  const updateFoodMenu = (menu: FoodMenu) => {
    setFoodMenu(menu);
    setLastSyncEvent('Daily Food Menu updated — synced to Resident & Family Apps');
  };

  const submitServiceRequest = (req: Omit<ServiceRequest, 'id' | 'createdAt' | 'status'>) => {
    const created: ServiceRequest = {
      ...req,
      id: `srv-${Date.now()}`,
      createdAt: `Today, ${nowTime()}`,
      status: 'Pending',
    };
    setServiceRequests((prev) => [created, ...prev]);
    setLastSyncEvent(`Family request (${req.type}) sent to Admin & Staff`);
  };

  const approveServiceRequest = (reqId: string) => {
    setServiceRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: 'Approved' } : r))
    );
    setLastSyncEvent('Service request approved by Admin');
  };

  const toggleStaffAttendance = (staffId: string) => {
    const timeStr = nowTime();
    setStaff((prev) =>
      prev.map((s) =>
        s.id === staffId
          ? { ...s, checkedIn: !s.checkedIn, lastCheckIn: !s.checkedIn ? timeStr : s.lastCheckIn }
          : s
      )
    );
    setLastSyncEvent('Staff shift attendance updated');
  };

  const addStaffMember = (member: Omit<StaffMember, 'id' | 'staffCode' | 'checkedIn' | 'salaryPaid'>) => {
    const created: StaffMember = {
      ...member,
      id: `st-${Date.now()}`,
      staffCode: `KRM-${member.role.slice(0, 3).toUpperCase()}-0${staff.length + 1}`,
      checkedIn: true,
      lastCheckIn: nowTime(),
      salaryPaid: false,
    };
    setStaff((prev) => [created, ...prev]);
    setLastSyncEvent(`Added staff member ${member.name} (${member.role})`);
  };

  const toggleStaffSalaryPaid = (staffId: string) => {
    setStaff((prev) =>
      prev.map((s) => (s.id === staffId ? { ...s, salaryPaid: !s.salaryPaid } : s))
    );
    setLastSyncEvent('Staff salary payout status updated');
  };

  const updateStaffShift = (staffId: string, shift: string) => {
    setStaff((prev) => prev.map((s) => (s.id === staffId ? { ...s, shift } : s)));
    setLastSyncEvent('Staff duty roster shift updated');
  };

  const submitStaffLeave = (leave: Omit<StaffLeaveRequest, 'id' | 'status'>) => {
    const created: StaffLeaveRequest = {
      ...leave,
      id: `lv-${Date.now()}`,
      status: 'Pending',
    };
    setLeaveRequests((prev) => [created, ...prev]);
    setLastSyncEvent(`Leave request submitted by ${leave.staffName} — sent to Admin`);
  };

  const updateStaffLeaveStatus = (leaveId: string, status: 'Approved' | 'Rejected') => {
    setLeaveRequests((prev) =>
      prev.map((l) => (l.id === leaveId ? { ...l, status } : l))
    );
    setLastSyncEvent(`Staff leave request ${status}`);
  };

  const toggleResidentAttendance = (residentId: string) => {
    setResidents((prev) =>
      prev.map((r) =>
        r.id === residentId ? { ...r, residentPresentToday: !r.residentPresentToday } : r
      )
    );
    setLastSyncEvent('Resident daily attendance updated by Staff');
  };

  const addResident = (resident: Omit<Resident, 'id'>) => {
    const created: Resident = {
      ...resident,
      id: `res-${Date.now()}`,
      residentPresentToday: true,
    };
    setResidents((prev) => [created, ...prev]);
    setRooms((prev) =>
      prev.map((rm) => {
        if (rm.roomNo === resident.roomNo) {
          const nextOcc = Math.min(rm.capacity, rm.occupied + 1);
          return {
            ...rm,
            occupied: nextOcc,
            status: nextOcc >= rm.capacity ? 'Occupied' : 'Vacant',
          };
        }
        return rm;
      })
    );
    setLastSyncEvent(`Resident ${resident.name} admitted to Room ${resident.roomNo}`);
  };

  const updateResidentContact = (
    residentId: string,
    contact: { partnerName: string; partnerPhone: string; emergencyContact?: string }
  ) => {
    const cleanName = contact.partnerName.trim();
    const cleanPhone = contact.partnerPhone.trim();
    const cleanEmergency = (contact.emergencyContact || cleanPhone).trim();
    setResidents((prev) =>
      prev.map((r) =>
        r.id === residentId
          ? {
              ...r,
              partnerName: cleanName || r.familyName,
              partnerPhone: cleanPhone || r.familyPhone,
              familyPhone: cleanPhone || r.familyPhone,
              emergencyContact: cleanEmergency || r.emergencyContact,
            }
          : r
      )
    );
    if (typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem(CONTACTS_STORAGE_KEY);
        const map = raw ? JSON.parse(raw) : {};
        map[residentId] = {
          partnerName: cleanName,
          partnerPhone: cleanPhone,
          emergencyContact: cleanEmergency,
        };
        window.localStorage.setItem(CONTACTS_STORAGE_KEY, JSON.stringify(map));
      } catch {
        // Ignore storage quota errors
      }
    }
    setLastSyncEvent(`Saved direct call contact (${cleanName}: ${cleanPhone})`);
  };

  const sendBroadcastNotification = (n: Omit<BroadcastNotification, 'id' | 'sentAt'>) => {
    const created: BroadcastNotification = {
      ...n,
      id: `not-${Date.now()}`,
      sentAt: `Today, ${nowTime()}`,
    };
    setNotifications((prev) => [created, ...prev]);
    setLastSyncEvent(`${n.channel} broadcast "${n.title}" sent to ${n.audience}`);
  };

  const addMediaItem = (item: Omit<ResidentMediaItem, 'id'>) => {
    const created: ResidentMediaItem = { ...item, id: `med-av-${Date.now()}` };
    setMediaItems((prev) => [created, ...prev]);
    setLastSyncEvent(`Added "${item.title}" to Resident App Bhajans & Videos`);
  };

  const deleteMediaItem = (id: string) => {
    setMediaItems((prev) => prev.filter((m) => m.id !== id));
    setLastSyncEvent('Removed media item from Resident App');
  };

  const addNewsItem = (item: Omit<CampusNewsItem, 'id' | 'date'>) => {
    const created: CampusNewsItem = { ...item, id: `nw-${Date.now()}`, date: '16 Dec 2026' };
    setNewsItems((prev) => [created, ...prev]);
    setLastSyncEvent(`Published news "${item.title}" to Website & Resident App`);
  };

  const deleteNewsItem = (id: string) => {
    setNewsItems((prev) => prev.filter((n) => n.id !== id));
    setLastSyncEvent('Removed news item from Website & Resident App');
  };

  const resetDemo = () => {
    setResidents(INITIAL_RESIDENTS);
    setRooms(INITIAL_ROOMS);
    setStaff(INITIAL_STAFF);
    setLeaveRequests(INITIAL_LEAVE_REQUESTS);
    setMedicines(INITIAL_MEDICINES);
    setHealthReports(INITIAL_HEALTH_REPORTS);
    setStaffTasks(INITIAL_STAFF_TASKS);
    setFees(INITIAL_FEES);
    setDonations(INITIAL_DONATIONS);
    setAdmissions(INITIAL_ADMISSIONS);
    setSosAlerts([]);
    setFoodMenu(INITIAL_FOOD_MENU);
    setDailyUpdates(INITIAL_UPDATES);
    setServiceRequests(INITIAL_SERVICE_REQUESTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setMediaItems(INITIAL_MEDIA_ITEMS);
    setNewsItems(INITIAL_NEWS_ITEMS);
    setFamilyLoggedIn(true);
    setLastSyncEvent('Kumbakonam Campus Demo restored to initial state');
  };

  return (
    <CareSystemContext.Provider
      value={{
        monitorPlatform,
        setMonitorPlatform,
        websitePage,
        setWebsitePage,
        adminSection,
        setAdminSection,
        mobilePersona,
        setMobilePersona,
        familyLoggedIn,
        setFamilyLoggedIn,
        appTheme,
        setAppThemeId,
        residents,
        rooms,
        staff,
        leaveRequests,
        medicines,
        healthReports,
        staffTasks,
        fees,
        donations,
        admissions,
        sosAlerts,
        foodMenu,
        dailyUpdates,
        serviceRequests,
        notifications,
        mediaItems,
        newsItems,
        lastSyncEvent,
        triggerSosAlert,
        resolveSosAlert,
        toggleStaffTask,
        updateMedicineStatus,
        addMedicine,
        logResidentVitals,
        logResidentMood,
        logResidentHydration,
        uploadHealthReport,
        submitAdmissionLead,
        updateLeadStatus,
        submitDonation,
        payFeeRecord,
        updateFoodMenu,
        submitServiceRequest,
        approveServiceRequest,
        toggleStaffAttendance,
        addStaffMember,
        toggleStaffSalaryPaid,
        updateStaffShift,
        submitStaffLeave,
        updateStaffLeaveStatus,
        toggleResidentAttendance,
        addResident,
        updateResidentContact,
        sendBroadcastNotification,
        addMediaItem,
        deleteMediaItem,
        addNewsItem,
        deleteNewsItem,
        resetDemo,
      }}
    >
      {children}
    </CareSystemContext.Provider>
  );
};

export const useCareSystem = () => {
  const ctx = useContext(CareSystemContext);
  if (!ctx) throw new Error('useCareSystem must be used inside CareSystemProvider');
  return ctx;
};
