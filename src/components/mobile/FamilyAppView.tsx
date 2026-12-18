import React, { useState } from 'react';
import {
  Activity,
  Bell,
  Calendar,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  FileText,
  Home,
  LogOut,
  Phone,
  PhoneOff,
  Plus,
  Save,
  Upload,
  User,
  X,
} from 'lucide-react';
import { ASSETS, TRUST_INFO, useCareSystem } from '../../context/CareSystemContext';
import { SafeImage } from '../SafeImage';

type FamilyTab = 'home' | 'feed' | 'health' | 'billing' | 'profile';

export const FamilyAppView: React.FC = () => {
  const {
    residents,
    medicines,
    healthReports,
    dailyUpdates,
    fees,
    foodMenu,
    sosAlerts,
    serviceRequests,
    notifications,
    familyLoggedIn,
    setFamilyLoggedIn,
    payFeeRecord,
    submitServiceRequest,
    uploadHealthReport,
    updateResidentContact,
  } = useCareSystem();

  const [activeTab, setActiveTab] = useState<FamilyTab>('home');
  const [voiceCallInfo, setVoiceCallInfo] = useState<{ name: string; phone: string } | null>(null);
  const [requestSheetOpen, setRequestSheetOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [reqType, setReqType] = useState<'Doctor Visit' | 'Special Food' | 'Outing Leave' | 'Feedback'>('Doctor Visit');
  const [reqNote, setReqNote] = useState('');
  const [reqSent, setReqSent] = useState(false);
  const [reportTitle, setReportTitle] = useState('');
  const [otpInput, setOtpInput] = useState('4829');

  const arjun = residents.find((r) => r.id === 'res-1') || residents[0];
  const savedCallName = arjun.partnerName || `${arjun.name} (Room ${arjun.roomNo})`;
  const savedCallPhone = arjun.partnerPhone || arjun.familyPhone || TRUST_INFO.phone;
  const toTelHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

  const [editContactName, setEditContactName] = useState(savedCallName);
  const [editContactPhone, setEditContactPhone] = useState(savedCallPhone);
  const [contactSavedToast, setContactSavedToast] = useState(false);
  const arjunUpdates = dailyUpdates.filter((u) => u.residentId === arjun.id);
  const arjunMeds = medicines.filter((m) => m.residentId === arjun.id);
  const arjunReports = healthReports.filter((hr) => hr.residentId === arjun.id);
  const arjunFee = fees.find((f) => f.residentId === arjun.id);
  const activeSos = sosAlerts.find((a) => a.residentId === arjun.id && a.status === 'Active');

  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqNote.trim()) return;
    submitServiceRequest({
      residentId: arjun.id,
      residentName: arjun.name,
      type: reqType,
      note: reqNote.trim(),
    });
    setReqSent(true);
    setReqNote('');
    setTimeout(() => {
      setReqSent(false);
      setRequestSheetOpen(false);
    }, 1400);
  };

  const handleReportUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeStr = file.size < 1024 * 1024
      ? `${Math.round(file.size / 1024)} KB`
      : `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    uploadHealthReport(
      arjun.id,
      reportTitle.trim() || file.name.replace(/\.[^/.]+$/, ''),
      `${arjun.familyName} (Family App)`,
      { name: file.name, size: sizeStr, type: file.type || 'application/pdf' }
    );
    setReportTitle('');
  };

  if (!familyLoggedIn) {
    return (
      <div className="h-full bg-[#FAFBF9] p-5 flex flex-col justify-center space-y-4">
        <img
          src={ASSETS.brandLogo}
          alt="KR Memorial Trust"
          referrerPolicy="no-referrer"
          className="w-24 h-24 mx-auto object-contain rounded-2xl bg-white border border-[#E3E6E0] p-1"
        />
        <div className="text-center">
          <div className="text-sm font-bold text-[#1A1D1A]">Family Member OTP Login</div>
          <div className="text-xs text-[#667067] mt-0.5">{arjun.familyPhone}</div>
        </div>
        <input
          type="text"
          value={otpInput}
          onChange={(e) => setOtpInput(e.target.value)}
          placeholder="Enter OTP"
          className="w-full px-3 py-2.5 text-center text-sm font-mono tracking-widest border border-[#D1D6CE] rounded-xl bg-white"
        />
        <button
          onClick={() => setFamilyLoggedIn(true)}
          className="w-full min-h-[44px] bg-[#1E3B2F] text-white text-xs font-semibold rounded-xl cursor-pointer"
        >
          Verify & Sign In
        </button>
      </div>
    );
  }

  return (
    <div className="relative h-full flex flex-col bg-[#F7F8F6] text-[#1A1D1A]">
      {/* Top App Bar with Brand Logo & Notifications */}
      <div className="px-3.5 py-2 bg-white/95 border-b border-[#E3E6E0] flex items-center justify-between shrink-0 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={ASSETS.brandLogo}
            alt="KR Memorial Trust"
            referrerPolicy="no-referrer"
            className="h-11 w-11 object-contain rounded-lg bg-white border border-[#E3E6E0] p-0.5 shrink-0"
          />
          <div className="min-w-0">
            <div className="text-xs font-bold tracking-tight truncate">
              <span className="text-[var(--brand-primary)]">KR Memorial</span>{' '}
              <span className="text-[var(--brand-accent)]">Trust</span>
            </div>
            <div className="text-[10px] text-[#667067] truncate">Family App · {arjun.familyName}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setNotifOpen(true)}
            className="relative min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg bg-[var(--brand-accent-soft)] border border-[#FED7AA] cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4 text-[var(--brand-accent)]" />
            <span className="absolute -top-1 -right-1 px-1 bg-[var(--brand-accent)] text-white text-[9px] font-mono rounded-full">
              {notifications.length}
            </span>
          </button>
          <button
            onClick={() => setRequestSheetOpen(true)}
            className="min-h-[36px] px-2.5 py-1 text-[11px] font-medium bg-[var(--brand-soft)] text-[var(--brand-primary)] rounded-lg flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Request
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto viewport-scroll p-3.5 space-y-3 pb-20">
        {activeSos && (
          <div className="p-3 bg-[#FEF2F2] border border-[#FCA5A5] rounded-2xl text-xs">
            <div className="font-semibold text-[#991B1B]">SOS Alert · Room {activeSos.roomNo}</div>
            <div className="text-[11px] text-[#B91C1C] mt-0.5">
              Triggered at {activeSos.triggeredAt}. On-duty nurse Anjali is responding.
            </div>
          </div>
        )}

        {activeTab === 'home' && (
          <>
            <div className="bg-white p-3.5 rounded-2xl border border-[#E3E6E0]">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border border-[#E3E6E0] shrink-0">
                  <SafeImage src={ASSETS.residentArjun} alt={arjun.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-[#1A1D1A] truncate">{arjun.name}</div>
                  <div className="text-[11px] text-[#555E57]">
                    Room {arjun.roomNo} · Age {arjun.age} · {arjun.status}
                  </div>
                  <div className="text-[11px] font-medium text-[#16A34A] mt-0.5">
                    Mood: {arjun.mood}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-[#F0F2EE] text-xs">
                <div>
                  <div className="text-[10px] text-[#667067]">Blood Pressure</div>
                  <div className="font-semibold font-mono tabular-nums">{arjun.bp}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#667067]">Fasting Sugar</div>
                  <div className="font-semibold font-mono tabular-nums">{arjun.sugar}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-3">
                <a
                  href={toTelHref(savedCallPhone)}
                  onClick={() => setVoiceCallInfo({ name: savedCallName, phone: savedCallPhone })}
                  className="min-h-[44px] flex flex-col items-center justify-center bg-[var(--brand-primary)] text-white text-xs font-medium rounded-xl hover:opacity-95 cursor-pointer px-2 py-1 text-center"
                >
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Phone className="w-3.5 h-3.5" />
                    Voice Call
                  </span>
                  <span className="text-[10px] opacity-90 font-mono truncate max-w-full">{savedCallPhone}</span>
                </a>
                <button
                  onClick={() => setRequestSheetOpen(true)}
                  className="min-h-[44px] flex items-center justify-center gap-1.5 bg-[var(--brand-accent)] text-white text-xs font-medium rounded-xl hover:opacity-95 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Request Care
                </button>
              </div>
            </div>

            <div className="bg-[var(--brand-soft)] p-3.5 rounded-2xl border border-[#C8E4D3] space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#1A1D1A]">Next Doctor Visit</span>
                <span className="font-mono text-[10px] text-[var(--brand-primary)] font-semibold tabular-nums">{arjun.nextDoctorVisit}</span>
              </div>
              <div className="text-[11px] text-[#4E564F]">Attending Nurse: {arjun.assignedNurse} · Kumbakonam</div>
            </div>

            <div className="bg-[var(--brand-accent-soft)] p-3.5 rounded-2xl border border-[#FED7AA]">
              <div className="text-xs font-semibold text-[#1A1D1A] mb-1.5">Today's Kitchen Menu</div>
              <div className="text-[11px] text-[#4E564F] space-y-1">
                <div><span className="font-medium text-[#1A1D1A]">Breakfast:</span> {foodMenu.breakfast}</div>
                <div><span className="font-medium text-[#1A1D1A]">Lunch:</span> {foodMenu.lunch}</div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'feed' && (
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#1A1D1A] px-0.5">Today's Care Timeline</div>
            {arjunUpdates.map((upd) => (
              <div key={upd.id} className="bg-white p-3 rounded-2xl border border-[#E3E6E0] space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-[#667067]">
                  <span>{upd.category} · {upd.actor}</span>
                  <span className="font-mono tabular-nums">{upd.time}</span>
                </div>
                <div className="text-xs font-semibold text-[#1A1D1A]">{upd.title}</div>
                <div className="text-[11px] text-[#4E564F]">{upd.detail}</div>
                {upd.photoPreviewUrl && (
                  <img src={upd.photoPreviewUrl} alt={upd.title} className="w-full h-32 object-cover rounded-xl border border-[#E3E6E0]" />
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'health' && (
          <div className="space-y-3">
            <div className="bg-white p-3.5 rounded-2xl border border-[#E3E6E0]">
              <div className="text-xs font-semibold text-[#1A1D1A] mb-2">Vitals Summary</div>
              <div className="grid grid-cols-3 gap-2 text-center bg-[#FAFBF9] p-2.5 rounded-xl border border-[#E3E6E0]">
                <div>
                  <div className="text-[10px] text-[#667067]">BP</div>
                  <div className="text-xs font-semibold font-mono tabular-nums">{arjun.bp.split(' ')[0]}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#667067]">Sugar</div>
                  <div className="text-xs font-semibold font-mono tabular-nums">{arjun.sugar.split(' ')[0]}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#667067]">Weight</div>
                  <div className="text-xs font-semibold font-mono tabular-nums">{arjun.weight}</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-3.5 rounded-2xl border border-[#E3E6E0] space-y-2.5">
              <div className="text-xs font-semibold text-[#1A1D1A]">Prescribed Medicines</div>
              {arjunMeds.map((med) => (
                <div key={med.id} className="flex items-start justify-between gap-2 pb-2 border-b border-[#F0F2EE] last:border-0 last:pb-0">
                  <div>
                    <div className="text-xs font-medium text-[#1A1D1A]">{med.medicineName}</div>
                    <div className="text-[11px] text-[#667067]">{med.dosage} · {med.timeSlot}</div>
                    {med.instructions && <div className="text-[10px] text-[#555E57] mt-0.5">{med.instructions}</div>}
                  </div>
                  <span className={`text-[11px] font-medium shrink-0 ${med.status === 'Given' ? 'text-[#16A34A]' : 'text-[#D97706]'}`}>
                    {med.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Upload Lab Report to Admin */}
            <div className="bg-white p-3.5 rounded-2xl border border-[#E3E6E0] space-y-2.5">
              <div className="text-xs font-semibold text-[#1A1D1A]">Medical Reports</div>
              <input
                type="text"
                value={reportTitle}
                onChange={(e) => setReportTitle(e.target.value)}
                placeholder="Report Title (e.g. ECG Dec 2026)"
                className="w-full px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-lg"
              />
              <label className="flex items-center justify-center gap-1.5 w-full py-2 bg-[#EEF5F0] text-[#1E3B2F] text-xs font-medium rounded-xl cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Medical Report (PDF / Image)</span>
                <input type="file" accept=".pdf,image/*" onChange={handleReportUpload} className="hidden" />
              </label>
              {arjunReports.map((hr) => (
                <div key={hr.id} className="flex items-center gap-2 text-[11px] pt-1.5 border-t border-[#F0F2EE]">
                  <FileText className="w-3.5 h-3.5 text-[#1E3B2F] shrink-0" />
                  <div className="min-w-0 flex-1 truncate">{hr.title} · {hr.file.size}</div>
                </div>
              ))}
            </div>

            <div className="bg-white p-3.5 rounded-2xl border border-[#E3E6E0]">
              <div className="text-xs font-semibold text-[#1A1D1A] mb-1.5">Submitted Requests</div>
              {serviceRequests.map((req) => (
                <div key={req.id} className="text-[11px] py-1.5 border-b border-[#F0F2EE] last:border-0 flex justify-between gap-2">
                  <span className="text-[#1A1D1A] truncate">{req.type}: {req.note}</span>
                  <span className={req.status === 'Approved' ? 'text-[#16A34A]' : 'text-[#D97706]'}>{req.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'billing' && arjunFee && (
          <div className="space-y-3">
            <div className="bg-white p-4 rounded-2xl border border-[#E3E6E0]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-[#1A1D1A]">{arjunFee.month} Bill</span>
                <span className={`text-xs font-semibold ${arjunFee.status === 'Paid' ? 'text-[#16A34A]' : 'text-[#D97706]'}`}>
                  {arjunFee.status}
                </span>
              </div>
              <div className="space-y-1.5 text-xs text-[#4E564F] py-2 border-y border-[#F0F2EE] tabular-nums">
                <div className="flex justify-between"><span>Single AC Suite Rent</span><span>₹{arjunFee.roomRent.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between"><span>South Indian Meals</span><span>₹{arjunFee.foodCharge.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between"><span>24x7 Nursing & Care</span><span>₹{arjunFee.medicalCharge.toLocaleString('en-IN')}</span></div>
              </div>
              <div className="flex justify-between items-center pt-2.5 text-sm font-semibold text-[#1A1D1A] tabular-nums">
                <span>Total Payable</span>
                <span>₹{arjunFee.totalAmount.toLocaleString('en-IN')}</span>
              </div>

              {arjunFee.status === 'Paid' ? (
                <div className="mt-3 p-2.5 bg-[#EEF5F0] rounded-xl text-[11px] text-[#1E3B2F] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Paid via {arjunFee.paymentMethod} · Receipt {arjunFee.receiptNo}</span>
                </div>
              ) : (
                <button
                  onClick={() => payFeeRecord(arjunFee.id, 'UPI')}
                  className="mt-3 w-full min-h-[44px] bg-[#1E3B2F] text-white text-xs font-semibold rounded-xl hover:bg-[#152B22] cursor-pointer"
                >
                  Pay Now via UPI · ₹{arjunFee.totalAmount.toLocaleString('en-IN')}
                </button>
              )}
            </div>
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="space-y-3">
            <div className="bg-white p-4 rounded-2xl border border-[#E3E6E0] space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#1E3B2F] text-white flex items-center justify-center text-base font-bold shrink-0">
                  MN
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#1A1D1A]">{arjun.familyName}</div>
                  <div className="text-[11px] text-[#555E57]">Family Member ({arjun.familyRelation}) · OTP Verified</div>
                </div>
              </div>
              <div className="space-y-1.5 text-xs pt-2 border-t border-[#F0F2EE]">
                <div className="flex justify-between"><span className="text-[#667067]">Mobile</span><span className="font-mono">{arjun.familyPhone}</span></div>
                <div className="flex justify-between"><span className="text-[#667067]">Linked Resident</span><span className="font-medium">{arjun.name} (Rm {arjun.roomNo})</span></div>
                <div className="flex justify-between"><span className="text-[#667067]">Campus</span><span>Kumbakonam, TN</span></div>
                <div className="flex justify-between"><span className="text-[#667067]">Trust Helpline</span><span className="font-mono">{TRUST_INFO.phone}</span></div>
              </div>
            </div>

            {/* Saved Contact Number for Direct Voice Calling */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!editContactPhone.trim()) return;
                updateResidentContact(arjun.id, {
                  partnerName: editContactName || arjun.familyName,
                  partnerPhone: editContactPhone,
                });
                setContactSavedToast(true);
                setTimeout(() => setContactSavedToast(false), 2200);
              }}
              className="bg-white p-4 rounded-2xl border border-[#E3E6E0] space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1A1D1A]">Saved Voice Call Contact</span>
                {contactSavedToast && <span className="text-[11px] font-semibold text-[#16A34A]">Saved</span>}
              </div>
              <input
                type="text"
                value={editContactName}
                onChange={(e) => setEditContactName(e.target.value)}
                placeholder="Resident / Partner Name"
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-xl"
              />
              <input
                type="tel"
                required
                value={editContactPhone}
                onChange={(e) => setEditContactPhone(e.target.value)}
                placeholder="+91 98424 44120"
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-xl font-mono"
              />
              <button
                type="submit"
                className="w-full min-h-[40px] bg-[var(--brand-primary)] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Save Direct Call Number
              </button>
            </form>

            <button
              onClick={() => setFamilyLoggedIn(false)}
              className="w-full min-h-[44px] bg-white border border-[#FECACA] text-[#DC2626] text-xs font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Switch / Re-Verify Mobile OTP
            </button>
          </div>
        )}
      </div>

      {/* Bottom 5-Tab Navigation Bar */}
      <nav className="absolute bottom-0 left-0 right-0 h-15 bg-white/95 backdrop-blur-md border-t border-[#E3E6E0] grid grid-cols-5 items-center px-1">
        {[
          { id: 'home' as FamilyTab, label: 'Home', icon: Home },
          { id: 'feed' as FamilyTab, label: 'Updates', icon: ClipboardList },
          { id: 'health' as FamilyTab, label: 'Health', icon: Activity },
          { id: 'billing' as FamilyTab, label: 'Billing', icon: CreditCard },
          { id: 'profile' as FamilyTab, label: 'Profile', icon: User },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                active ? 'text-[var(--brand-primary)] font-semibold' : 'text-[#667067]'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Notifications Sheet */}
      {notifOpen && (
        <div className="absolute inset-0 z-30 bg-black/45 flex items-end">
          <div className="w-full max-h-[80%] bg-white rounded-t-3xl p-4 flex flex-col space-y-3 overflow-y-auto">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#1A1D1A]">Notifications & Alerts</span>
              <button onClick={() => setNotifOpen(false)} className="cursor-pointer"><X className="w-4 h-4 text-[#555E57]" /></button>
            </div>
            {notifications.map((n) => (
              <div key={n.id} className="p-3 bg-[#FAFBF9] rounded-xl border border-[#E3E6E0]">
                <div className="flex justify-between text-[11px] font-semibold text-[#1E3B2F]">
                  <span>{n.title}</span>
                  <span className="text-[#667067] font-mono">{n.sentAt}</span>
                </div>
                <div className="text-[11px] text-[#4E564F] mt-1">{n.message}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Normal Voice Call Overlay */}
      {voiceCallInfo && (
        <div className="absolute inset-0 z-30 bg-[#141A16] text-white flex flex-col justify-between p-5">
          <div className="text-center pt-4">
            <div className="text-xs text-[#A6B5AC]">Normal Voice Call · Dialing Stored Number</div>
            <div className="text-base font-semibold mt-1">{voiceCallInfo.name}</div>
            <div className="text-sm text-[#86EFAC] font-mono mt-1 tabular-nums">{voiceCallInfo.phone}</div>
            <div className="text-[11px] text-[#A6B5AC] mt-0.5">Room {arjun.roomNo} · Kumbakonam</div>
          </div>
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-2 border-[#4A7C63] relative">
            <SafeImage src={ASSETS.residentArjun} alt={arjun.name} className="w-full h-full object-cover" />
          </div>
          <div className="space-y-2.5 pb-4">
            <a
              href={toTelHref(voiceCallInfo.phone)}
              className="w-full min-h-[44px] rounded-xl bg-[var(--brand-primary)] text-white text-xs font-semibold flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Open Phone Dialer ({voiceCallInfo.phone})
            </a>
            <div className="flex justify-center">
              <button
                onClick={() => setVoiceCallInfo(null)}
                className="w-14 h-14 rounded-full bg-[#DC2626] text-white flex items-center justify-center hover:bg-[#B91C1C] cursor-pointer"
                aria-label="End Call"
              >
                <PhoneOff className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Request Service Bottom Sheet */}
      {requestSheetOpen && (
        <div className="absolute inset-0 z-30 bg-black/45 flex items-end">
          <form onSubmit={handleServiceSubmit} className="w-full bg-white rounded-t-3xl p-4 space-y-3">
            <div className="w-10 h-1 bg-[#D1D6CE] rounded-full mx-auto" />
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#1A1D1A]">Request Care Service</span>
              <button type="button" onClick={() => setRequestSheetOpen(false)} className="cursor-pointer">
                <X className="w-4 h-4 text-[#667067]" />
              </button>
            </div>
            {reqSent ? (
              <div className="p-3 bg-[#EEF5F0] text-[#1E3B2F] text-xs rounded-xl">
                Request sent to Admin & Nurse Anjali!
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['Doctor Visit', 'Special Food', 'Outing Leave', 'Feedback'] as const).map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setReqType(t)}
                      className={`py-2 px-2 text-[11px] font-medium rounded-lg border cursor-pointer ${
                        reqType === t ? 'bg-[#1E3B2F] text-white border-[#1E3B2F]' : 'border-[#D1D6CE] text-[#1A1D1A]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  required
                  value={reqNote}
                  onChange={(e) => setReqNote(e.target.value)}
                  placeholder="Enter details for the nursing or kitchen team..."
                  className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-xl"
                />
                <button
                  type="submit"
                  className="w-full min-h-[44px] bg-[#1E3B2F] text-white text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Send Request
                </button>
              </>
            )}
          </form>
        </div>
      )}
    </div>
  );
};
