import React, { useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BedDouble,
  Bell,
  Check,
  Download,
  FileCheck2,
  FileText,
  HeartPulse,
  IndianRupee,
  LayoutDashboard,
  Music,
  Pill,
  Plus,
  Search,
  Settings,
  Trash2,
  UserCheck,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import { ASSETS, TRUST_INFO, useCareSystem } from '../../context/CareSystemContext';
import {
  AdminSection,
  BroadcastNotification,
  LeadStatus,
  MedicineStatus,
  ResidentStatus,
  StaffMember,
  UploadedDocument,
} from '../../types/care';
import { SafeImage } from '../SafeImage';

export const AdminPanelView: React.FC = () => {
  const {
    adminSection,
    setAdminSection,
    residents,
    rooms,
    staff,
    leaveRequests,
    medicines,
    healthReports,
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
    resolveSosAlert,
    updateMedicineStatus,
    addMedicine,
    updateLeadStatus,
    payFeeRecord,
    updateFoodMenu,
    approveServiceRequest,
    toggleStaffAttendance,
    addStaffMember,
    toggleStaffSalaryPaid,
    updateStaffShift,
    updateStaffLeaveStatus,
    addResident,
    updateResidentContact,
    sendBroadcastNotification,
    addMediaItem,
    deleteMediaItem,
    addNewsItem,
    deleteNewsItem,
  } = useCareSystem();

  const [residentSearch, setResidentSearch] = useState('');
  const [residentFilter, setResidentFilter] = useState<'All' | ResidentStatus>('All');
  const [showAddResident, setShowAddResident] = useState(false);

  // Add Resident Form
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('73');
  const [newGender, setNewGender] = useState<'Male' | 'Female'>('Male');
  const [newRoom, setNewRoom] = useState('106');
  const [newFamily, setNewFamily] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newCond, setNewCond] = useState('Diabetes');
  const [editingPhoneResId, setEditingPhoneResId] = useState<string | null>(null);
  const [editPhoneDraft, setEditPhoneDraft] = useState('');

  // Add Staff Form
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [stName, setStName] = useState('');
  const [stRole, setStRole] = useState<StaffMember['role']>('Nurse');
  const [stPhone, setStPhone] = useState('');
  const [stShift, setStShift] = useState('Morning (07:00 – 15:00)');
  const [stSalary, setStSalary] = useState('22000');

  // Add Medicine Form
  const [showAddMed, setShowAddMed] = useState(false);
  const [medResId, setMedResId] = useState('res-1');
  const [medName, setMedName] = useState('');
  const [medDosage, setMedDosage] = useState('1 Tab after Breakfast');
  const [medSlot, setMedSlot] = useState<'Morning' | 'Afternoon' | 'Night'>('Morning');
  const [medInstr, setMedInstr] = useState('');
  const [medDoc, setMedDoc] = useState('Dr. Murugesan, MD');

  // Broadcast Form
  const [bcTitle, setBcTitle] = useState('');
  const [bcMsg, setBcMsg] = useState('');
  const [bcAudience, setBcAudience] = useState<BroadcastNotification['audience']>('All Families');
  const [bcChannel, setBcChannel] = useState<BroadcastNotification['channel']>('Push');
  const [bcSentToast, setBcSentToast] = useState(false);

  // Content & Media Manager Form (feeds Resident App Music & News)
  const [mediaKind, setMediaKind] = useState<'Audio' | 'Video'>('Audio');
  const [mediaTitle, setMediaTitle] = useState('');
  const [mediaDuration, setMediaDuration] = useState('10:00');
  const [newsCategory, setNewsCategory] = useState('Health Camp');
  const [newsTitle, setNewsTitle] = useState('');
  const [newsSummary, setNewsSummary] = useState('');

  // Document Preview Modal
  const [previewDoc, setPreviewDoc] = useState<UploadedDocument | null>(null);

  // Food menu editor local draft
  const [menuDraft, setMenuDraft] = useState(foodMenu);
  const [menuSavedToast, setMenuSavedToast] = useState(false);

  const activeSos = sosAlerts.filter((a) => a.status === 'Active');
  const totalVacantBeds = rooms.reduce((acc, r) => acc + Math.max(0, r.capacity - r.occupied), 0);
  const paidFeesTotal = fees.filter((f) => f.status === 'Paid').reduce((s, f) => s + f.totalAmount, 0);
  const pendingFeesTotal = fees.filter((f) => f.status !== 'Paid').reduce((s, f) => s + f.totalAmount, 0);
  const donationsMonthTotal = donations.reduce((s, d) => s + d.amount, 0);

  const navItems: { id: AdminSection; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: activeSos.length || undefined },
    { id: 'residents', label: 'Residents', icon: Users },
    { id: 'rooms', label: 'Rooms', icon: BedDouble },
    { id: 'staff', label: 'Staff Management', icon: UserCheck, badge: leaveRequests.filter((l) => l.status === 'Pending').length || undefined },
    { id: 'fees', label: 'Fees & Billing', icon: IndianRupee },
    { id: 'health', label: 'Medicine & Health', icon: Pill },
    { id: 'food', label: 'Food Menu', icon: Utensils },
    { id: 'donations', label: 'Donations', icon: HeartPulse },
    { id: 'admissions', label: 'Leads & Docs', icon: FileCheck2, badge: admissions.filter((l) => l.status === 'New').length || undefined },
    { id: 'content', label: 'Music & News', icon: Music },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings & Profile', icon: Settings },
  ];

  const filteredResidents = residents.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(residentSearch.toLowerCase()) ||
      r.roomNo.includes(residentSearch);
    const matchesStatus = residentFilter === 'All' || r.status === residentFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddResident = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newFamily.trim()) return;
    addResident({
      name: newName.trim(),
      age: Number(newAge) || 72,
      gender: newGender,
      bloodGroup: 'B+',
      roomNo: newRoom,
      admissionDate: '16 Dec 2026',
      healthConditions: [newCond],
      allergies: 'None reported',
      emergencyContact: newPhone.trim() || TRUST_INFO.phone,
      familyName: newFamily.trim(),
      familyRelation: 'Son / Daughter',
      familyPhone: newPhone.trim() || TRUST_INFO.phone,
      partnerName: `${newFamily.trim()} (Partner / Family)`,
      partnerPhone: newPhone.trim() || TRUST_INFO.phone,
      status: 'Active',
      assignedNurse: 'Anjali Sharma, RN',
      bp: '122/78 mmHg',
      sugar: '105 mg/dL',
      weight: '62 kg',
      mood: 'Settled',
      nextDoctorVisit: '18 Dec · 11:30 AM',
    });
    setShowAddResident(false);
    setNewName('');
    setNewFamily('');
    setNewPhone('');
  };

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stName.trim() || !stPhone.trim()) return;
    addStaffMember({
      name: stName.trim(),
      role: stRole,
      phone: stPhone.trim(),
      shift: stShift,
      salary: Number(stSalary) || 18000,
      joiningDate: '16 Dec 2026',
    });
    setShowAddStaff(false);
    setStName('');
    setStPhone('');
  };

  const handleAddMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medName.trim()) return;
    const res = residents.find((r) => r.id === medResId) || residents[0];
    addMedicine({
      residentId: res.id,
      residentName: res.name,
      roomNo: res.roomNo,
      medicineName: medName.trim(),
      dosage: medDosage.trim(),
      timeSlot: medSlot,
      instructions: medInstr.trim() || 'Administer as directed.',
      prescribedBy: medDoc,
    });
    setShowAddMed(false);
    setMedName('');
    setMedInstr('');
  };

  const handleSaveMenu = (e: React.FormEvent) => {
    e.preventDefault();
    updateFoodMenu(menuDraft);
    setMenuSavedToast(true);
    setTimeout(() => setMenuSavedToast(false), 2500);
  };

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bcTitle.trim() || !bcMsg.trim()) return;
    sendBroadcastNotification({
      title: bcTitle.trim(),
      message: bcMsg.trim(),
      audience: bcAudience,
      channel: bcChannel,
    });
    setBcTitle('');
    setBcMsg('');
    setBcSentToast(true);
    setTimeout(() => setBcSentToast(false), 2500);
  };

  const downloadCsvReport = (filename: string, rows: string[][]) => {
    const csv = rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex min-h-full bg-[#F6F7F5] text-[#1A1D1A]">
      {/* Sidebar */}
      <aside className="w-52 shrink-0 bg-white border-r border-[#E3E6E0] p-3 flex flex-col justify-between">
        <div>
          <div className="px-2 py-2 mb-3 text-center border-b border-[#F0F2EE] pb-3">
            <img
              src={ASSETS.brandLogo}
              alt="KR Memorial Trust"
              referrerPolicy="no-referrer"
              className="w-24 h-24 mx-auto object-contain rounded-xl bg-white border border-[#E3E6E0] p-1 mb-2"
            />
            <div className="text-xs font-bold tracking-tight">
              <span className="text-[var(--brand-primary)]">KR Memorial</span>{' '}
              <span className="text-[var(--brand-accent)]">Trust</span>
            </div>
            <div className="text-[10px] text-[#667067]">Kumbakonam · Reg. 29/2025</div>
          </div>
          <nav className="space-y-0.5">
            {navItems.map((item) => {
              const active = adminSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setAdminSection(item.id)}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--brand-primary)] text-white'
                      : 'text-[#4B534D] hover:bg-[var(--brand-soft)] hover:text-[#1A1D1A]'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <item.icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        active ? 'bg-white/20 text-white' : 'bg-[#DC2626] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="px-2.5 py-2 border-t border-[#E3E6E0] text-[11px] text-[#667067]">
          Ramesh Krishnan · Manager
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-5 overflow-x-hidden">
        {activeSos.map((alert) => (
          <div
            key={alert.id}
            className="mb-4 p-3.5 bg-[#FEF2F2] border border-[#FECACA] rounded-xl flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#DC2626] text-white flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#991B1B]">
                  Active Emergency SOS · Room {alert.roomNo} ({alert.residentName})
                </div>
                <div className="text-[11px] text-[#B91C1C]">
                  Triggered at {alert.triggeredAt} · Nurse & Family alerted
                </div>
              </div>
            </div>
            <button
              onClick={() => resolveSosAlert(alert.id, 'Admin Desk & Nurse Anjali')}
              className="px-3 py-1.5 text-xs font-semibold bg-[#DC2626] text-white rounded-lg hover:bg-[#B91C1C] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Dispatch & Resolve
            </button>
          </div>
        ))}

        {/* Top Breadcrumb */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E3E6E0]">
          <div className="text-xs text-[#667067]">
            KR Memorial Trust (Kumbakonam) / <span className="text-[#1A1D1A] font-medium capitalize">{adminSection}</span>
          </div>
          <div className="text-[11px] font-mono text-[#667067] tabular-nums">16 Dec 2026</div>
        </div>

        {/* DASHBOARD */}
        {adminSection === 'dashboard' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: 'Total Residents', value: residents.length.toString(), sub: `${residents.filter((r) => r.status === 'Active').length} Active on campus`, tint: 'bg-[var(--brand-soft)] border-[#C8E4D3]' },
                { label: 'Vacant Beds', value: `${totalVacantBeds} / ${rooms.reduce((a, r) => a + r.capacity, 0)}`, sub: `${rooms.length} total rooms`, tint: 'bg-[#F0F9FF] border-[#BAE6FD]' },
                { label: 'On-Duty Staff', value: `${staff.filter((s) => s.checkedIn).length} / ${staff.length}`, sub: 'Morning & Day shifts', tint: 'bg-[#F0FDFA] border-[#99F6E4]' },
                { label: 'Active SOS Alerts', value: activeSos.length.toString(), sub: activeSos.length ? 'Immediate attention' : 'All rooms nominal', alert: activeSos.length > 0, tint: 'bg-white border-[#E3E6E0]' },
                { label: 'Fees Collected', value: `₹${paidFeesTotal.toLocaleString('en-IN')}`, sub: 'December 2026 cycle', tint: 'bg-[#ECFDF5] border-[#A7F3D0]' },
                { label: 'Pending Fees', value: `₹${pendingFeesTotal.toLocaleString('en-IN')}`, sub: `${fees.filter((f) => f.status !== 'Paid').length} invoice(s) due`, tint: 'bg-[#FFFBEB] border-[#FDE68A]' },
                { label: 'Monthly Donations', value: `₹${donationsMonthTotal.toLocaleString('en-IN')}`, sub: `${donations.length} 80G receipts`, tint: 'bg-[var(--brand-accent-soft)] border-[#FED7AA]' },
                { label: 'New Admission Leads', value: admissions.filter((l) => l.status === 'New').length.toString(), sub: `${admissions.length} total inquiries`, tint: 'bg-[#FAF5FF] border-[#E9D5FF]' },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className={`p-3.5 rounded-xl border ${
                    kpi.alert ? 'bg-[#FEF2F2] border-[#FCA5A5]' : kpi.tint
                  }`}
                >
                  <div className="text-[11px] text-[#555E57] font-medium">{kpi.label}</div>
                  <div
                    className={`text-lg font-semibold mt-1 tabular-nums ${
                      kpi.alert ? 'text-[#DC2626]' : 'text-[#1A1D1A]'
                    }`}
                  >
                    {kpi.value}
                  </div>
                  <div className="text-[11px] text-[#667067] mt-0.5">{kpi.sub}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border border-[#E3E6E0]">
                <div className="text-xs font-semibold text-[#1A1D1A] mb-3">Live Care Activity Feed</div>
                <div className="space-y-2.5">
                  {dailyUpdates.slice(0, 5).map((u) => (
                    <div key={u.id} className="pb-2.5 border-b border-[#F0F2EE] last:border-0 last:pb-0">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#1A1D1A]">{u.title}</span>
                        <span className="text-[11px] font-mono text-[#667067] tabular-nums">{u.time}</span>
                      </div>
                      <div className="text-[11px] text-[#667067] mt-0.5">{u.detail}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-[#E3E6E0]">
                <div className="text-xs font-semibold text-[#1A1D1A] mb-3">Family Service Requests</div>
                <div className="space-y-2.5">
                  {serviceRequests.map((req) => (
                    <div key={req.id} className="p-3 bg-[#FAFBF9] rounded-lg border border-[#E3E6E0] flex items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-medium text-[#1A1D1A]">
                          {req.type} · {req.residentName}
                        </div>
                        <div className="text-[11px] text-[#667067] mt-0.5">{req.note}</div>
                      </div>
                      {req.status === 'Pending' ? (
                        <button
                          onClick={() => approveServiceRequest(req.id)}
                          className="px-2.5 py-1 text-[11px] font-medium bg-[#1E3B2F] text-white rounded-md hover:bg-[#152B22] shrink-0 cursor-pointer"
                        >
                          Approve
                        </button>
                      ) : (
                        <span className="text-[11px] font-medium text-[#16A34A] shrink-0">Approved</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RESIDENTS */}
        {adminSection === 'residents' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#667067] absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    value={residentSearch}
                    onChange={(e) => setResidentSearch(e.target.value)}
                    placeholder="Search name or room..."
                    className="pl-8 pr-3 py-1.5 text-xs bg-white border border-[#D1D6CE] rounded-lg"
                  />
                </div>
                <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-[#E3E6E0]">
                  {(['All', 'Active', 'On Leave'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setResidentFilter(f)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-md cursor-pointer ${
                        residentFilter === f ? 'bg-[#1E3B2F] text-white' : 'text-[#555E57]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setShowAddResident(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#1E3B2F] text-white rounded-lg hover:bg-[#152B22] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Resident
              </button>
            </div>

            {showAddResident && (
              <form onSubmit={handleAddResident} className="bg-white p-4 rounded-xl border border-[#1E3B2F] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1A1D1A]">Admit New Resident</span>
                  <button type="button" onClick={() => setShowAddResident(false)} className="cursor-pointer">
                    <X className="w-4 h-4 text-[#667067]" />
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <input
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Resident Name"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md"
                  />
                  <input
                    type="number"
                    value={newAge}
                    onChange={(e) => setNewAge(e.target.value)}
                    placeholder="Age"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md tabular-nums"
                  />
                  <select
                    value={newGender}
                    onChange={(e) => setNewGender(e.target.value as 'Male' | 'Female')}
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md bg-white"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                  <select
                    value={newRoom}
                    onChange={(e) => setNewRoom(e.target.value)}
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md bg-white"
                  >
                    {rooms.map((rm) => (
                      <option key={rm.id} value={rm.roomNo}>
                        Room {rm.roomNo} ({rm.type})
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    value={newFamily}
                    onChange={(e) => setNewFamily(e.target.value)}
                    placeholder="Partner / Family Name"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md"
                  />
                  <input
                    type="tel"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="Call Phone (+91 ...)"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md font-mono"
                  />
                  <input
                    value={newCond}
                    onChange={(e) => setNewCond(e.target.value)}
                    placeholder="Health Condition"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-medium bg-[#1E3B2F] text-white rounded-md cursor-pointer"
                >
                  Save & Assign Room
                </button>
              </form>
            )}

            <div className="bg-white rounded-xl border border-[#E3E6E0] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E3E6E0] text-[#667067]">
                    <th className="py-2.5 px-3 font-medium">Resident</th>
                    <th className="py-2.5 px-3 font-medium">Room</th>
                    <th className="py-2.5 px-3 font-medium">Saved Call Contact</th>
                    <th className="py-2.5 px-3 font-medium">Health & Vitals</th>
                    <th className="py-2.5 px-3 font-medium">Today</th>
                    <th className="py-2.5 px-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredResidents.map((r) => (
                    <tr key={r.id} className="border-b border-[#F0F2EE] last:border-0 hover:bg-[#FAFBF9]">
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full overflow-hidden bg-[#E8ECE6] shrink-0 flex items-center justify-center text-[11px] font-semibold text-[#1E3B2F]">
                            {r.photoUrl ? (
                              <SafeImage src={r.photoUrl} alt={r.name} className="w-full h-full object-cover" />
                            ) : (
                              r.name.charAt(0)
                            )}
                          </div>
                          <div>
                            <div className="font-medium text-[#1A1D1A]">{r.name}</div>
                            <div className="text-[11px] text-[#667067]">
                              {r.age} yrs · {r.gender} · {r.bloodGroup}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-mono tabular-nums">Rm {r.roomNo}</td>
                      <td className="py-2.5 px-3">
                        {editingPhoneResId === r.id ? (
                          <div className="flex items-center gap-1">
                            <input
                              type="tel"
                              value={editPhoneDraft}
                              onChange={(e) => setEditPhoneDraft(e.target.value)}
                              className="w-28 px-1.5 py-1 text-[11px] font-mono border border-[#D1D6CE] rounded bg-white"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (editPhoneDraft.trim()) {
                                  updateResidentContact(r.id, {
                                    partnerName: r.partnerName || r.familyName,
                                    partnerPhone: editPhoneDraft,
                                  });
                                }
                                setEditingPhoneResId(null);
                              }}
                              className="px-2 py-1 text-[10px] font-semibold bg-[#1E3B2F] text-white rounded cursor-pointer"
                            >
                              Save
                            </button>
                          </div>
                        ) : (
                          <div>
                            <div className="text-[11px] font-medium text-[#1A1D1A] truncate max-w-[140px]">
                              {r.partnerName || r.familyName}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-mono text-[#1E3B2F] tabular-nums">
                                {r.partnerPhone || r.familyPhone}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingPhoneResId(r.id);
                                  setEditPhoneDraft(r.partnerPhone || r.familyPhone);
                                }}
                                className="text-[10px] text-[#667067] underline hover:text-[#1A1D1A] cursor-pointer"
                              >
                                Edit
                              </button>
                            </div>
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="text-[#1A1D1A]">{r.healthConditions.join(', ')}</div>
                        <div className="text-[11px] font-mono text-[#667067] tabular-nums">
                          BP {r.bp} · Sugar {r.sugar}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-[11px]">
                        {r.residentPresentToday !== false ? 'Present' : 'Away'}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className={r.status === 'Active' ? 'text-[#16A34A] font-medium' : 'text-[#D97706] font-medium'}>
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ROOMS */}
        {adminSection === 'rooms' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {rooms.map((rm) => (
              <div key={rm.id} className="bg-white p-4 rounded-xl border border-[#E3E6E0]">
                <div className="flex items-baseline justify-between mb-1">
                  <span className="text-sm font-semibold text-[#1A1D1A] tabular-nums">Room {rm.roomNo}</span>
                  <span
                    className={`text-xs font-medium ${
                      rm.status === 'Vacant' ? 'text-[#16A34A]' : 'text-[#555E57]'
                    }`}
                  >
                    {rm.status}
                  </span>
                </div>
                <div className="text-xs text-[#667067] mb-3">
                  {rm.type} · {rm.ac} · {rm.floor}
                </div>
                <div className="flex items-center justify-between text-xs pt-2.5 border-t border-[#F0F2EE] tabular-nums">
                  <span>Occupancy: {rm.occupied}/{rm.capacity}</span>
                  <span className="font-semibold text-[#1E3B2F]">₹{rm.pricePerMonth.toLocaleString('en-IN')}/mo</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* STAFF MANAGEMENT (Full Add, Shift Roster, Attendance, Leave, Salary) */}
        {adminSection === 'staff' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-[#1A1D1A]">Staff Management, Roster & Payroll</div>
                <div className="text-[11px] text-[#667067]">
                  Total Monthly Payroll: ₹{staff.reduce((s, m) => s + m.salary, 0).toLocaleString('en-IN')}
                </div>
              </div>
              <button
                onClick={() => setShowAddStaff(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#1E3B2F] text-white rounded-lg hover:bg-[#152B22] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Staff
              </button>
            </div>

            {showAddStaff && (
              <form onSubmit={handleAddStaff} className="bg-white p-4 rounded-xl border border-[#1E3B2F] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1A1D1A]">Onboard New Staff Member</span>
                  <button type="button" onClick={() => setShowAddStaff(false)} className="cursor-pointer">
                    <X className="w-4 h-4 text-[#667067]" />
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <input
                    required
                    value={stName}
                    onChange={(e) => setStName(e.target.value)}
                    placeholder="Full Name"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md"
                  />
                  <select
                    value={stRole}
                    onChange={(e) => setStRole(e.target.value as StaffMember['role'])}
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md bg-white"
                  >
                    <option value="Nurse">Nurse</option>
                    <option value="Caretaker">Caretaker</option>
                    <option value="Cook">Cook</option>
                    <option value="Cleaner">Cleaner</option>
                    <option value="Manager">Manager</option>
                  </select>
                  <input
                    required
                    value={stPhone}
                    onChange={(e) => setStPhone(e.target.value)}
                    placeholder="Phone (+91...)"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md"
                  />
                  <select
                    value={stShift}
                    onChange={(e) => setStShift(e.target.value)}
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md bg-white"
                  >
                    <option value="Morning (07:00 – 15:00)">Morning (07:00 – 15:00)</option>
                    <option value="Evening (14:00 – 22:00)">Evening (14:00 – 22:00)</option>
                    <option value="Night (22:00 – 07:00)">Night (22:00 – 07:00)</option>
                    <option value="General (09:00 – 18:00)">General (09:00 – 18:00)</option>
                  </select>
                  <input
                    type="number"
                    value={stSalary}
                    onChange={(e) => setStSalary(e.target.value)}
                    placeholder="Monthly Salary (₹)"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md tabular-nums"
                  />
                </div>
                <button type="submit" className="px-4 py-1.5 text-xs font-medium bg-[#1E3B2F] text-white rounded-md cursor-pointer">
                  Save Staff Member
                </button>
              </form>
            )}

            <div className="bg-white rounded-xl border border-[#E3E6E0] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E3E6E0] text-[#667067]">
                    <th className="py-2.5 px-3 font-medium">Staff Member</th>
                    <th className="py-2.5 px-3 font-medium">Role & Duty Shift</th>
                    <th className="py-2.5 px-3 font-medium">Salary Status</th>
                    <th className="py-2.5 px-3 font-medium">Attendance</th>
                  </tr>
                </thead>
                <tbody>
                  {staff.map((st) => (
                    <tr key={st.id} className="border-b border-[#F0F2EE] last:border-0">
                      <td className="py-2.5 px-3">
                        <div className="font-medium text-[#1A1D1A]">{st.name}</div>
                        <div className="text-[11px] font-mono text-[#667067]">{st.staffCode} · {st.phone}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="font-medium">{st.role}</div>
                        <select
                          value={st.shift}
                          onChange={(e) => updateStaffShift(st.id, e.target.value)}
                          className="mt-1 text-[11px] bg-[#FAFBF9] border border-[#D1D6CE] rounded px-1.5 py-0.5 cursor-pointer"
                        >
                          <option value="Morning (07:00 – 15:00)">Morning (07:00 – 15:00)</option>
                          <option value="Evening (14:00 – 22:00)">Evening (14:00 – 22:00)</option>
                          <option value="Night (22:00 – 07:00)">Night (22:00 – 07:00)</option>
                          <option value="Day (06:00 – 14:00)">Day (06:00 – 14:00)</option>
                          <option value="General (09:00 – 18:00)">General (09:00 – 18:00)</option>
                        </select>
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="font-mono tabular-nums font-medium">₹{st.salary.toLocaleString('en-IN')}</div>
                        <button
                          onClick={() => toggleStaffSalaryPaid(st.id)}
                          className={`mt-1 text-[10px] font-medium px-2 py-0.5 rounded cursor-pointer ${
                            st.salaryPaid ? 'bg-[#EEF5F0] text-[#16A34A]' : 'bg-[#FFFBEB] text-[#D97706]'
                          }`}
                        >
                          {st.salaryPaid ? 'Dec Paid' : 'Mark Paid'}
                        </button>
                      </td>
                      <td className="py-2.5 px-3">
                        <button
                          onClick={() => toggleStaffAttendance(st.id)}
                          className={`px-2.5 py-1 text-[11px] font-medium rounded-md cursor-pointer ${
                            st.checkedIn
                              ? 'bg-[#EEF5F0] text-[#16A34A]'
                              : 'bg-[#FEF3C7] text-[#D97706]'
                          }`}
                        >
                          {st.checkedIn ? `Present (${st.lastCheckIn})` : 'Mark Present'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Staff Leave Requests */}
            <div className="bg-white p-4 rounded-xl border border-[#E3E6E0]">
              <div className="text-xs font-semibold text-[#1A1D1A] mb-2.5">Staff Leave Requests</div>
              <div className="space-y-2">
                {leaveRequests.map((lv) => (
                  <div key={lv.id} className="p-3 bg-[#FAFBF9] rounded-lg border border-[#E3E6E0] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-medium text-[#1A1D1A]">{lv.staffName} ({lv.role}) · {lv.dates}</div>
                      <div className="text-[11px] text-[#667067]">{lv.reason}</div>
                    </div>
                    {lv.status === 'Pending' ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateStaffLeaveStatus(lv.id, 'Approved')}
                          className="px-2.5 py-1 text-[11px] bg-[#1E3B2F] text-white rounded-md cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateStaffLeaveStatus(lv.id, 'Rejected')}
                          className="px-2.5 py-1 text-[11px] bg-[#FEF2F2] text-[#DC2626] rounded-md cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className={lv.status === 'Approved' ? 'text-[#16A34A] font-medium' : 'text-[#DC2626] font-medium'}>
                        {lv.status}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FEES & BILLING */}
        {adminSection === 'fees' && (
          <div className="bg-white rounded-xl border border-[#E3E6E0] overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E3E6E0] text-[#667067]">
                  <th className="py-2.5 px-3 font-medium">Resident</th>
                  <th className="py-2.5 px-3 font-medium">Breakdown</th>
                  <th className="py-2.5 px-3 font-medium">Total</th>
                  <th className="py-2.5 px-3 font-medium">Status / Action</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((f) => (
                  <tr key={f.id} className="border-b border-[#F0F2EE] last:border-0">
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-[#1A1D1A]">{f.residentName}</div>
                      <div className="text-[11px] text-[#667067]">Room {f.roomNo} · {f.month}</div>
                    </td>
                    <td className="py-2.5 px-3 text-[11px] text-[#667067] tabular-nums">
                      Rent ₹{f.roomRent.toLocaleString('en-IN')} + Food ₹{f.foodCharge.toLocaleString('en-IN')} + Med ₹{f.medicalCharge.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2.5 px-3 font-semibold font-mono tabular-nums">
                      ₹{f.totalAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2.5 px-3">
                      {f.status === 'Paid' ? (
                        <div className="text-[#16A34A] font-medium">
                          Paid ({f.paymentMethod}) · <span className="font-mono text-[11px]">{f.receiptNo}</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => payFeeRecord(f.id, 'UPI')}
                          className="px-2.5 py-1 text-[11px] font-medium bg-[#1E3B2F] text-white rounded-md hover:bg-[#152B22] cursor-pointer"
                        >
                          Record Payment
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* MEDICINE & HEALTH MANAGEMENT */}
        {adminSection === 'health' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-[#1A1D1A]">Medicine Master & Resident Health Reports</div>
                <div className="text-[11px] text-[#667067]">Assign prescriptions and track daily compliance.</div>
              </div>
              <button
                onClick={() => setShowAddMed(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#1E3B2F] text-white rounded-lg cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Assign Medicine
              </button>
            </div>

            {showAddMed && (
              <form onSubmit={handleAddMedicine} className="bg-white p-4 rounded-xl border border-[#1E3B2F] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">Assign New Prescription</span>
                  <button type="button" onClick={() => setShowAddMed(false)} className="cursor-pointer">
                    <X className="w-4 h-4 text-[#667067]" />
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <select
                    value={medResId}
                    onChange={(e) => setMedResId(e.target.value)}
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md bg-white"
                  >
                    {residents.map((r) => (
                      <option key={r.id} value={r.id}>{r.name} (Rm {r.roomNo})</option>
                    ))}
                  </select>
                  <input
                    required
                    value={medName}
                    onChange={(e) => setMedName(e.target.value)}
                    placeholder="Medicine Name (e.g. Amlodipine 5mg)"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md"
                  />
                  <input
                    required
                    value={medDosage}
                    onChange={(e) => setMedDosage(e.target.value)}
                    placeholder="Dosage (e.g. 1 Tab)"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md"
                  />
                  <select
                    value={medSlot}
                    onChange={(e) => setMedSlot(e.target.value as 'Morning' | 'Afternoon' | 'Night')}
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md bg-white"
                  >
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Night">Night</option>
                  </select>
                  <input
                    value={medDoc}
                    onChange={(e) => setMedDoc(e.target.value)}
                    placeholder="Prescribing Doctor"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md"
                  />
                  <input
                    value={medInstr}
                    onChange={(e) => setMedInstr(e.target.value)}
                    placeholder="Nursing Instructions"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md"
                  />
                </div>
                <button type="submit" className="px-4 py-1.5 text-xs font-medium bg-[#1E3B2F] text-white rounded-md cursor-pointer">
                  Save & Sync to Mobile Apps
                </button>
              </form>
            )}

            <div className="bg-white rounded-xl border border-[#E3E6E0] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E3E6E0] text-[#667067]">
                    <th className="py-2.5 px-3 font-medium">Resident</th>
                    <th className="py-2.5 px-3 font-medium">Medicine & Instructions</th>
                    <th className="py-2.5 px-3 font-medium">Schedule</th>
                    <th className="py-2.5 px-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {medicines.map((m) => (
                    <tr key={m.id} className="border-b border-[#F0F2EE] last:border-0">
                      <td className="py-2.5 px-3">
                        <div className="font-medium text-[#1A1D1A]">{m.residentName}</div>
                        <div className="text-[11px] text-[#667067]">Room {m.roomNo}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="font-medium text-[#1A1D1A]">{m.medicineName} · {m.dosage}</div>
                        <div className="text-[11px] text-[#667067]">
                          {m.instructions || 'Standard dose'}{m.prescribedBy ? ` · ${m.prescribedBy}` : ''}
                        </div>
                      </td>
                      <td className="py-2.5 px-3">{m.timeSlot}</td>
                      <td className="py-2.5 px-3">
                        <select
                          value={m.status}
                          onChange={(e) => updateMedicineStatus(m.id, e.target.value as MedicineStatus)}
                          className={`px-2 py-1 text-xs rounded-md border font-medium cursor-pointer ${
                            m.status === 'Given'
                              ? 'bg-[#EEF5F0] text-[#16A34A] border-[#BFD8C7]'
                              : m.status === 'Missed'
                              ? 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]'
                              : 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]'
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Given">Given</option>
                          <option value="Missed">Missed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Uploaded Medical Lab Reports from Family App */}
            <div className="bg-white p-4 rounded-xl border border-[#E3E6E0]">
              <div className="text-xs font-semibold text-[#1A1D1A] mb-2.5">Uploaded Family Health Reports</div>
              <div className="space-y-2">
                {healthReports.map((hr) => (
                  <div key={hr.id} className="p-2.5 bg-[#FAFBF9] rounded-lg border border-[#E3E6E0] flex items-center justify-between text-xs">
                    <div>
                      <div className="font-medium text-[#1A1D1A]">{hr.title}</div>
                      <div className="text-[11px] text-[#667067]">{hr.file.name} ({hr.file.size}) · {hr.uploadedBy} · {hr.uploadedAt}</div>
                    </div>
                    <button
                      onClick={() => setPreviewDoc(hr.file)}
                      className="text-[11px] font-medium text-[#1E3B2F] underline cursor-pointer"
                    >
                      View File
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FOOD MENU */}
        {adminSection === 'food' && (
          <form onSubmit={handleSaveMenu} className="bg-white p-5 rounded-xl border border-[#E3E6E0] space-y-3.5 max-w-xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-[#1A1D1A]">Daily Kitchen Menu Setup</div>
                <div className="text-[11px] text-[#667067]">Changes sync live to Website, Family App, and Resident App.</div>
              </div>
              {menuSavedToast && (
                <span className="flex items-center gap-1 text-xs font-medium text-[#16A34A]">
                  <Check className="w-3.5 h-3.5" /> Synced
                </span>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Breakfast</label>
              <input
                type="text"
                value={menuDraft.breakfast}
                onChange={(e) => setMenuDraft({ ...menuDraft, breakfast: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Lunch</label>
              <input
                type="text"
                value={menuDraft.lunch}
                onChange={(e) => setMenuDraft({ ...menuDraft, lunch: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Evening Snacks</label>
              <input
                type="text"
                value={menuDraft.snacks}
                onChange={(e) => setMenuDraft({ ...menuDraft, snacks: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Dinner</label>
              <input
                type="text"
                value={menuDraft.dinner}
                onChange={(e) => setMenuDraft({ ...menuDraft, dinner: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold bg-[#1E3B2F] text-white rounded-lg hover:bg-[#152B22] cursor-pointer"
            >
              Publish Menu to Apps & Website
            </button>
          </form>
        )}

        {/* DONATIONS */}
        {adminSection === 'donations' && (
          <div className="bg-white rounded-xl border border-[#E3E6E0] overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E3E6E0] text-[#667067]">
                  <th className="py-2.5 px-3 font-medium">Donor</th>
                  <th className="py-2.5 px-3 font-medium">Purpose & Channel</th>
                  <th className="py-2.5 px-3 font-medium">Amount</th>
                  <th className="py-2.5 px-3 font-medium">80G Receipt</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((d) => (
                  <tr key={d.id} className="border-b border-[#F0F2EE] last:border-0">
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-[#1A1D1A]">{d.donorName}</div>
                      <div className="text-[11px] font-mono text-[#667067]">{d.phone} · {d.date}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div>{d.purpose}</div>
                      <div className="text-[11px] text-[#667067]">{d.source || 'Website'}</div>
                    </td>
                    <td className="py-2.5 px-3 font-semibold font-mono text-[#1E3B2F] tabular-nums">
                      ₹{d.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px] text-[#555E57]">
                      {d.receiptNo} · {d.paymentMethod}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ADMISSIONS & ENQUIRIES (with Uploaded Aadhar & Medical Report Inspection) */}
        {adminSection === 'admissions' && (
          <div className="space-y-3">
            {admissions.map((lead) => (
              <div key={lead.id} className="bg-white p-4 rounded-xl border border-[#E3E6E0] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-[#1A1D1A]">
                      {lead.applicantName} ({lead.age} yrs, {lead.gender})
                    </div>
                    <div className="text-[11px] text-[#555E57] mt-0.5">
                      {lead.roomPreference} · {lead.source} · {lead.submittedAt}
                    </div>
                    <div className="text-[11px] text-[#4E564F] mt-1">
                      Health: {lead.healthCondition} · Contact: {lead.familyContact}
                    </div>
                  </div>
                  <select
                    value={lead.status}
                    onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                    className="px-2.5 py-1.5 text-xs font-medium bg-[#FAFBF9] border border-[#D1D6CE] rounded-lg cursor-pointer"
                  >
                    {(['New', 'Called', 'Visited', 'Admitted', 'Rejected'] as const).map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {(lead.aadharFile || lead.medicalReportFile) && (
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F0F2EE]">
                    {lead.aadharFile && (
                      <button
                        onClick={() => setPreviewDoc(lead.aadharFile!)}
                        className="flex items-center gap-1.5 px-2.5 py-1 bg-[#FAFBF9] border border-[#D1D6CE] rounded-lg text-[11px] font-medium text-[#1E3B2F] hover:bg-[#EEF5F0] cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Aadhar: {lead.aadharFile.name} ({lead.aadharFile.size})
                      </button>
                    )}
                    {lead.medicalReportFile && (
                      <button
                        onClick={() => setPreviewDoc(lead.medicalReportFile!)}
                        className="flex items-center gap-1.5 px-2.5 py-1 bg-[#FAFBF9] border border-[#D1D6CE] rounded-lg text-[11px] font-medium text-[#1E3B2F] hover:bg-[#EEF5F0] cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Medical Report: {lead.medicalReportFile.name} ({lead.medicalReportFile.size})
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* MUSIC & NEWS CONTENT FEEDER FOR RESIDENT APP & WEBSITE */}
        {adminSection === 'content' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Feed Music / Bhajans / Devotional Videos */}
            <div className="bg-white p-4 rounded-xl border border-[#E3E6E0] space-y-3">
              <div>
                <div className="text-xs font-semibold text-[#1A1D1A]">Feed Bhajans, Old Songs & Videos</div>
                <div className="text-[11px] text-[#667067]">Entries added here load directly into Resident App → Media.</div>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!mediaTitle.trim()) return;
                  addMediaItem({
                    kind: mediaKind,
                    title: mediaTitle.trim(),
                    duration: mediaDuration || '10:00',
                    addedBy: 'Admin Desk',
                  });
                  setMediaTitle('');
                }}
                className="space-y-2.5"
              >
                <div className="grid grid-cols-3 gap-2">
                  <select
                    value={mediaKind}
                    onChange={(e) => setMediaKind(e.target.value as 'Audio' | 'Video')}
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-lg bg-white"
                  >
                    <option value="Audio">Audio / Bhajan</option>
                    <option value="Video">Devotional Video</option>
                  </select>
                  <input
                    type="text"
                    value={mediaDuration}
                    onChange={(e) => setMediaDuration(e.target.value)}
                    placeholder="Duration (10:00)"
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-lg font-mono"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 text-xs font-semibold bg-[#1E3B2F] text-white rounded-lg cursor-pointer"
                  >
                    Add Track
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={mediaTitle}
                  onChange={(e) => setMediaTitle(e.target.value)}
                  placeholder="Title (e.g. Thiruppavai Morning Chant)"
                  className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
                />
              </form>

              <div className="space-y-2 pt-2 border-t border-[#F0F2EE]">
                {mediaItems.map((m) => (
                  <div key={m.id} className="p-2.5 bg-[#FAFBF9] rounded-lg border border-[#E3E6E0] flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <div className="font-medium text-[#1A1D1A] truncate">{m.title}</div>
                      <div className="text-[10px] text-[#667067]">{m.kind} · {m.duration} · {m.addedBy}</div>
                    </div>
                    <button
                      onClick={() => deleteMediaItem(m.id)}
                      className="text-[#DC2626] p-1 cursor-pointer shrink-0"
                      aria-label="Delete media"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Feed Campus News & Health Camp Notices */}
            <div className="bg-white p-4 rounded-xl border border-[#E3E6E0] space-y-3">
              <div>
                <div className="text-xs font-semibold text-[#1A1D1A]">Feed Campus News & Health Camp Updates</div>
                <div className="text-[11px] text-[#667067]">Syncs live to Resident App → Media News & Public Website News.</div>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newsTitle.trim() || !newsSummary.trim()) return;
                  addNewsItem({
                    category: newsCategory,
                    title: newsTitle.trim(),
                    summary: newsSummary.trim(),
                    publishedBy: 'Admin Desk',
                  });
                  setNewsTitle('');
                  setNewsSummary('');
                }}
                className="space-y-2.5"
              >
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={newsCategory}
                    onChange={(e) => setNewsCategory(e.target.value)}
                    className="px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-lg bg-white"
                  >
                    <option value="Health Camp">Health Camp</option>
                    <option value="Campus Weather">Campus Weather</option>
                    <option value="Community">Community</option>
                    <option value="Nutrition Tip">Nutrition Tip</option>
                  </select>
                  <button
                    type="submit"
                    className="px-3 py-1.5 text-xs font-semibold bg-[#1E3B2F] text-white rounded-lg cursor-pointer"
                  >
                    Publish News
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  placeholder="Headline (e.g. Saturday Physio & Yoga Session)"
                  className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
                />
                <textarea
                  rows={2}
                  required
                  value={newsSummary}
                  onChange={(e) => setNewsSummary(e.target.value)}
                  placeholder="Details (e.g. Visiting physiotherapist at 10:30 AM in prayer hall)"
                  className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
                />
              </form>

              <div className="space-y-2 pt-2 border-t border-[#F0F2EE]">
                {newsItems.map((n) => (
                  <div key={n.id} className="p-2.5 bg-[#FAFBF9] rounded-lg border border-[#E3E6E0] flex items-start justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <div className="font-medium text-[#1A1D1A]">{n.title}</div>
                      <div className="text-[11px] text-[#555E57] mt-0.5">{n.summary}</div>
                      <div className="text-[10px] text-[#667067] mt-0.5">{n.category} · {n.date}</div>
                    </div>
                    <button
                      onClick={() => deleteNewsItem(n.id)}
                      className="text-[#DC2626] p-1 cursor-pointer shrink-0"
                      aria-label="Delete news"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* NOTIFICATIONS & BROADCASTS */}
        {adminSection === 'notifications' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <form onSubmit={handleSendBroadcast} className="lg:col-span-6 bg-white p-4 rounded-xl border border-[#E3E6E0] space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-semibold text-[#1A1D1A]">Broadcast Push / WhatsApp / SMS</div>
                {bcSentToast && <span className="text-[11px] text-[#16A34A] font-medium">Broadcast Sent</span>}
              </div>
              <input
                type="text"
                required
                value={bcTitle}
                onChange={(e) => setBcTitle(e.target.value)}
                placeholder="Announcement Title (e.g. Pongal Celebration Invite)"
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
              />
              <textarea
                rows={3}
                required
                value={bcMsg}
                onChange={(e) => setBcMsg(e.target.value)}
                placeholder="Write message for families or residents..."
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={bcAudience}
                  onChange={(e) => setBcAudience(e.target.value as BroadcastNotification['audience'])}
                  className="px-2.5 py-2 text-xs border border-[#D1D6CE] rounded-lg bg-white"
                >
                  <option value="All Families">All Families</option>
                  <option value="All Residents">All Residents</option>
                  <option value="Room 104 Family">Room 104 Family</option>
                </select>
                <select
                  value={bcChannel}
                  onChange={(e) => setBcChannel(e.target.value as BroadcastNotification['channel'])}
                  className="px-2.5 py-2 text-xs border border-[#D1D6CE] rounded-lg bg-white"
                >
                  <option value="Push">App Push</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="SMS">SMS</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-2 text-xs font-semibold bg-[#1E3B2F] text-white rounded-lg cursor-pointer"
              >
                Send Broadcast Now
              </button>
            </form>

            <div className="lg:col-span-6 bg-white p-4 rounded-xl border border-[#E3E6E0] space-y-2.5">
              <div className="text-xs font-semibold text-[#1A1D1A]">Sent History</div>
              {notifications.map((n) => (
                <div key={n.id} className="p-3 bg-[#FAFBF9] rounded-lg border border-[#E3E6E0]">
                  <div className="flex items-center justify-between text-xs font-medium text-[#1A1D1A]">
                    <span>{n.title}</span>
                    <span className="text-[10px] font-mono text-[#667067]">{n.channel} · {n.sentAt}</span>
                  </div>
                  <div className="text-[11px] text-[#555E57] mt-0.5">{n.message}</div>
                  <div className="text-[10px] text-[#1E3B2F] mt-1">Audience: {n.audience}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REPORTS */}
        {adminSection === 'reports' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              {
                title: 'Resident Census Report',
                metric: `${residents.length} Residents`,
                sub: `${residents.filter((r) => r.status === 'Active').length} Active · Kumbakonam`,
                onExport: () =>
                  downloadCsvReport('residents-report.csv', [
                    ['Name', 'Age', 'Room', 'BP', 'Sugar', 'Status'],
                    ...residents.map((r) => [r.name, String(r.age), r.roomNo, r.bp, r.sugar, r.status]),
                  ]),
              },
              {
                title: 'Fees Collection Report',
                metric: `₹${paidFeesTotal.toLocaleString('en-IN')} Collected`,
                sub: `₹${pendingFeesTotal.toLocaleString('en-IN')} Pending`,
                onExport: () =>
                  downloadCsvReport('fees-report.csv', [
                    ['Resident', 'Room', 'Month', 'Total', 'Status'],
                    ...fees.map((f) => [f.residentName, f.roomNo, f.month, String(f.totalAmount), f.status]),
                  ]),
              },
              {
                title: 'Staff Attendance Report',
                metric: `${staff.filter((s) => s.checkedIn).length}/${staff.length} Present`,
                sub: `Payroll ₹${staff.reduce((s, m) => s + m.salary, 0).toLocaleString('en-IN')}`,
                onExport: () =>
                  downloadCsvReport('staff-attendance.csv', [
                    ['Staff Code', 'Name', 'Role', 'Shift', 'Present'],
                    ...staff.map((s) => [s.staffCode, s.name, s.role, s.shift, s.checkedIn ? 'Yes' : 'No']),
                  ]),
              },
              {
                title: '80G Donation Report',
                metric: `₹${donationsMonthTotal.toLocaleString('en-IN')}`,
                sub: `${donations.length} Verified Donations`,
                onExport: () =>
                  downloadCsvReport('donations-80g.csv', [
                    ['Donor', 'Amount', 'Purpose', 'Receipt No', 'Date'],
                    ...donations.map((d) => [d.donorName, String(d.amount), d.purpose, d.receiptNo, d.date]),
                  ]),
              },
              {
                title: 'Medicine Compliance Report',
                metric: `${Math.round((medicines.filter((m) => m.status === 'Given').length / medicines.length) * 100)}% Given`,
                sub: `${medicines.length} Scheduled Doses`,
                onExport: () =>
                  downloadCsvReport('medicine-compliance.csv', [
                    ['Resident', 'Medicine', 'Slot', 'Status'],
                    ...medicines.map((m) => [m.residentName, m.medicineName, m.timeSlot, m.status]),
                  ]),
              },
              {
                title: 'Room Occupancy Report',
                metric: `${rooms.reduce((a, r) => a + r.occupied, 0)}/${rooms.reduce((a, r) => a + r.capacity, 0)} Beds`,
                sub: `${totalVacantBeds} Beds Vacant`,
                onExport: () =>
                  downloadCsvReport('room-occupancy.csv', [
                    ['Room No', 'Type', 'AC', 'Occupied', 'Capacity', 'Monthly Fee'],
                    ...rooms.map((r) => [r.roomNo, r.type, r.ac, String(r.occupied), String(r.capacity), String(r.pricePerMonth)]),
                  ]),
              },
            ].map((rep) => (
              <div key={rep.title} className="bg-white p-4 rounded-xl border border-[#E3E6E0] flex flex-col justify-between">
                <div>
                  <div className="text-xs text-[#667067]">{rep.title}</div>
                  <div className="text-lg font-semibold text-[#1A1D1A] mt-1 tabular-nums">{rep.metric}</div>
                  <div className="text-[11px] text-[#555E57] mt-0.5">{rep.sub}</div>
                </div>
                <button
                  onClick={rep.onExport}
                  className="mt-3 flex items-center justify-center gap-1.5 w-full py-1.5 text-xs font-medium border border-[#D1D6CE] rounded-lg hover:bg-[#FAFBF9] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
              </div>
            ))}
          </div>
        )}

        {/* SETTINGS & ADMIN PROFILE */}
        {adminSection === 'settings' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border border-[#E3E6E0] space-y-2.5 text-xs">
              <div className="text-sm font-semibold text-[#1A1D1A]">Trust & Campus Settings</div>
              <div><span className="text-[#667067]">Trust Name:</span> <span className="font-medium">{TRUST_INFO.trustName}</span></div>
              <div><span className="text-[#667067]">Registration:</span> <span className="font-mono">{TRUST_INFO.regNo}</span></div>
              <div><span className="text-[#667067]">Address:</span> {TRUST_INFO.address}</div>
              <div><span className="text-[#667067]">Helpline:</span> <span className="font-mono">{TRUST_INFO.phone}</span></div>
              <div><span className="text-[#667067]">Trustees:</span> K. Madhavan (Advocate) & M. Suganthi (M.Com., MBA)</div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#E3E6E0] space-y-2.5 text-xs">
              <div className="text-sm font-semibold text-[#1A1D1A]">Admin Users & Role Permissions</div>
              {[
                { role: 'Super Admin (Trustees)', access: 'Full Campus, Financial & Settings Access' },
                { role: 'Manager (Ramesh Krishnan)', access: 'Residents, Staff, Fees, Leads & Reports' },
                { role: 'Nurse / Caretaker (Anjali Sharma, RN)', access: 'Assigned Residents, Vitals, Tasks & SOS' },
                { role: 'Family Member (Meera Natarajan)', access: 'Linked Resident Feed, Health & Billing' },
                { role: 'Resident (Arjun Natarajan)', access: 'Personal Profile, Meds, SOS & Donations' },
              ].map((rp) => (
                <div key={rp.role} className="p-2.5 bg-[#FAFBF9] rounded-lg border border-[#E3E6E0]">
                  <div className="font-medium text-[#1A1D1A]">{rp.role}</div>
                  <div className="text-[11px] text-[#667067]">{rp.access}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Document Inspection Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl border border-[#E3E6E0] p-4 space-y-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#F0F2EE] pb-2">
              <div>
                <div className="text-xs font-semibold text-[#1A1D1A]">{previewDoc.name}</div>
                <div className="text-[11px] text-[#667067] font-mono">{previewDoc.size} · {previewDoc.type}</div>
              </div>
              <button onClick={() => setPreviewDoc(null)} className="cursor-pointer">
                <X className="w-4 h-4 text-[#555E57]" />
              </button>
            </div>
            {previewDoc.previewUrl ? (
              <img
                src={previewDoc.previewUrl}
                alt={previewDoc.name}
                className="w-full max-h-72 object-contain rounded-lg border border-[#E3E6E0]"
              />
            ) : (
              <div className="p-6 bg-[#FAFBF9] rounded-xl border border-[#E3E6E0] text-center text-xs text-[#555E57]">
                <FileText className="w-8 h-8 text-[#1E3B2F] mx-auto mb-2" />
                Verified document file attached ({previewDoc.name}). Ready for campus records.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
