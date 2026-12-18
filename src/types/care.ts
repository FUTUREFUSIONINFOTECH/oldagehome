export type ResidentStatus = 'Active' | 'Hospitalized' | 'On Leave' | 'Discharged';
export type RoomStatus = 'Vacant' | 'Occupied' | 'Maintenance';
export type RoomType = 'Single Suite' | 'Twin Sharing' | 'Triple Sharing';
export type LeadStatus = 'New' | 'Called' | 'Visited' | 'Admitted' | 'Rejected';
export type PaymentStatus = 'Paid' | 'Pending' | 'Partial';
export type MedicineStatus = 'Pending' | 'Given' | 'Missed';

export interface UploadedDocument {
  name: string;
  size: string;
  type: string;
  previewUrl?: string;
}

export interface Resident {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  bloodGroup: string;
  roomNo: string;
  admissionDate: string;
  healthConditions: string[];
  allergies: string;
  emergencyContact: string;
  familyName: string;
  familyRelation: string;
  familyPhone: string;
  partnerName?: string;
  partnerPhone?: string;
  status: ResidentStatus;
  assignedNurse: string;
  bp: string;
  sugar: string;
  weight: string;
  mood: string;
  nextDoctorVisit: string;
  photoUrl?: string;
  residentPresentToday?: boolean;
}

export interface Room {
  id: string;
  roomNo: string;
  floor: string;
  type: RoomType;
  ac: 'AC' | 'Non-AC';
  capacity: number;
  occupied: number;
  pricePerMonth: number;
  status: RoomStatus;
  imageUrl?: string;
  features: string[];
}

export interface StaffMember {
  id: string;
  staffCode: string;
  name: string;
  role: 'Nurse' | 'Caretaker' | 'Cook' | 'Cleaner' | 'Manager';
  phone: string;
  shift: string;
  salary: number;
  salaryPaid: boolean;
  joiningDate: string;
  checkedIn: boolean;
  lastCheckIn?: string;
  photoUrl?: string;
}

export interface StaffLeaveRequest {
  id: string;
  staffId: string;
  staffName: string;
  role: string;
  dates: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface MedicineTask {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  medicineName: string;
  dosage: string;
  timeSlot: 'Morning' | 'Afternoon' | 'Night';
  instructions?: string;
  prescribedBy?: string;
  status: MedicineStatus;
  updatedAt?: string;
}

export interface HealthReportUpload {
  id: string;
  residentId: string;
  title: string;
  uploadedBy: string;
  uploadedAt: string;
  file: UploadedDocument;
}

export interface StaffDutyTask {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  title: string;
  category: 'Medicine' | 'Meal' | 'Vitals' | 'Care';
  time: string;
  completed: boolean;
}

export interface FeeRecord {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  month: string;
  roomRent: number;
  foodCharge: number;
  medicalCharge: number;
  totalAmount: number;
  status: PaymentStatus;
  paymentMethod?: 'UPI' | 'Card' | 'Bank Transfer' | 'Cash';
  paidDate?: string;
  receiptNo?: string;
}

export interface DonationRecord {
  id: string;
  donorName: string;
  phone: string;
  amount: number;
  date: string;
  purpose: 'Food Sponsorship' | 'Medicine Fund' | 'Room Sponsor' | 'Monthly Care';
  paymentMethod: 'UPI' | 'Card' | 'Net Banking';
  receiptNo: string;
  source?: 'Website' | 'Resident App' | 'Admin Desk';
}

export interface AdmissionLead {
  id: string;
  applicantName: string;
  age: number;
  gender: 'Male' | 'Female';
  roomPreference: string;
  healthCondition: string;
  familyContact: string;
  submittedAt: string;
  source: 'Admission Form' | 'Website Enquiry';
  status: LeadStatus;
  notes: string;
  aadharFile?: UploadedDocument;
  medicalReportFile?: UploadedDocument;
}

export interface SosAlert {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  triggeredAt: string;
  status: 'Active' | 'Resolved';
  resolvedBy?: string;
}

export interface FoodMenu {
  breakfast: string;
  lunch: string;
  snacks: string;
  dinner: string;
  specialDietNote: string;
}

export interface DailyUpdate {
  id: string;
  residentId: string;
  time: string;
  title: string;
  detail: string;
  category: 'Food' | 'Medicine' | 'Activity' | 'Vitals' | 'Alert';
  actor: string;
  photoPreviewUrl?: string;
}

export interface ServiceRequest {
  id: string;
  residentId: string;
  residentName: string;
  type: 'Doctor Visit' | 'Special Food' | 'Outing Leave' | 'Feedback';
  note: string;
  createdAt: string;
  status: 'Pending' | 'Approved';
}

export interface BroadcastNotification {
  id: string;
  title: string;
  message: string;
  audience: 'All Families' | 'All Residents' | 'Room 104 Family';
  channel: 'Push' | 'WhatsApp' | 'SMS';
  sentAt: string;
}

export interface ResidentMediaItem {
  id: string;
  kind: 'Audio' | 'Video';
  title: string;
  duration: string;
  addedBy: string;
}

export interface CampusNewsItem {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  publishedBy: string;
}

export type MonitorPlatform = 'website' | 'admin';
export type WebsitePage =
  | 'home'
  | 'about'
  | 'facilities'
  | 'rooms'
  | 'gallery'
  | 'admission'
  | 'donate'
  | 'news'
  | 'contact';
export type AdminSection =
  | 'dashboard'
  | 'residents'
  | 'rooms'
  | 'staff'
  | 'fees'
  | 'health'
  | 'food'
  | 'donations'
  | 'admissions'
  | 'notifications'
  | 'content'
  | 'reports'
  | 'settings';
export type MobilePersona = 'family' | 'resident' | 'staff';
