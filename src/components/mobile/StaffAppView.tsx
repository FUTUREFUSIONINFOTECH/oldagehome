import React, { useState } from 'react';
import {
  AlertTriangle,
  Camera,
  Check,
  CheckSquare,
  ClipboardCheck,
  HeartPulse,
  MapPin,
  Square,
  User,
} from 'lucide-react';
import { ASSETS, useCareSystem } from '../../context/CareSystemContext';
import { SafeImage } from '../SafeImage';

type StaffTab = 'duties' | 'vitals' | 'sos' | 'profile';

export const StaffAppView: React.FC = () => {
  const {
    staff,
    staffTasks,
    sosAlerts,
    residents,
    leaveRequests,
    toggleStaffTask,
    resolveSosAlert,
    logResidentVitals,
    toggleStaffAttendance,
    toggleResidentAttendance,
    submitStaffLeave,
  } = useCareSystem();

  const [activeTab, setActiveTab] = useState<StaffTab>('duties');
  const [bpInput, setBpInput] = useState('122/78 mmHg');
  const [sugarInput, setSugarInput] = useState('108 mg/dL');
  const [moodInput, setMoodInput] = useState('Cheerful');
  const [noteInput, setNoteInput] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);
  const [vitalsSaved, setVitalsSaved] = useState(false);

  // Leave request form in Staff Profile
  const [leaveDates, setLeaveDates] = useState('24 Dec 2026');
  const [leaveReason, setLeaveReason] = useState('');
  const [leaveSent, setLeaveSent] = useState(false);

  const nurseAnjali = staff[0];
  const activeSos = sosAlerts.filter((a) => a.status === 'Active');

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhotoPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleVitalsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    logResidentVitals('res-1', bpInput, sugarInput, moodInput, noteInput, photoPreview);
    setVitalsSaved(true);
    setNoteInput('');
    setPhotoPreview(undefined);
    setTimeout(() => setVitalsSaved(false), 2000);
  };

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaveReason.trim()) return;
    submitStaffLeave({
      staffId: nurseAnjali.id,
      staffName: nurseAnjali.name,
      role: nurseAnjali.role,
      dates: leaveDates,
      reason: leaveReason.trim(),
    });
    setLeaveReason('');
    setLeaveSent(true);
    setTimeout(() => setLeaveSent(false), 2000);
  };

  return (
    <div className="relative h-full flex flex-col bg-[#F6F7F5] text-[#1A1D1A]">
      {/* Top Staff Header with Clear Brand Logo */}
      <div className="px-3.5 py-2 bg-white border-b border-[#E3E6E0] flex items-center justify-between shrink-0 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={ASSETS.brandLogo}
            alt="KR Memorial Trust"
            referrerPolicy="no-referrer"
            className="h-11 w-11 object-contain rounded-lg bg-white border border-[#E3E6E0] p-0.5 shrink-0"
          />
          <div className="min-w-0">
            <div className="text-[11px] font-bold tracking-tight truncate">
              <span className="text-[var(--brand-primary)]">KR Memorial</span>{' '}
              <span className="text-[var(--brand-accent)]">Trust</span>
              <span className="text-[#667067] font-normal"> · Staff</span>
            </div>
            <div className="text-xs font-semibold text-[#1A1D1A] truncate">{nurseAnjali.name}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[#D1D6CE] shrink-0">
            <SafeImage src={ASSETS.nurseAnjali} alt={nurseAnjali.name} className="w-full h-full object-cover" />
          </div>
          {activeSos.length > 0 && (
            <button
              onClick={() => setActiveTab('sos')}
              className="px-2 py-1 bg-[#DC2626] text-white text-[10px] font-bold rounded-md cursor-pointer"
            >
              {activeSos.length} SOS
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto viewport-scroll p-3.5 space-y-3 pb-20">
        {activeSos.length > 0 && activeTab !== 'sos' && (
          <div className="p-3 bg-[#FEF2F2] border border-[#FCA5A5] rounded-2xl flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-[#991B1B]">SOS · Room {activeSos[0].roomNo}</div>
              <div className="text-[11px] text-[#B91C1C]">{activeSos[0].residentName}</div>
            </div>
            <button
              onClick={() => setActiveTab('sos')}
              className="px-2.5 py-1.5 bg-[#DC2626] text-white text-[11px] font-semibold rounded-lg cursor-pointer"
            >
              Respond
            </button>
          </div>
        )}

        {activeTab === 'duties' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-0.5">
              <span className="text-xs font-semibold text-[#1A1D1A]">Today's Duty Checklist</span>
              <span className="text-[11px] font-mono text-[#555E57] tabular-nums">
                {staffTasks.filter((t) => t.completed).length}/{staffTasks.length} Done
              </span>
            </div>
            {staffTasks.map((task) => (
              <button
                key={task.id}
                onClick={() => toggleStaffTask(task.id)}
                className={`w-full min-h-[56px] p-3 rounded-2xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                  task.completed
                    ? 'bg-[var(--brand-soft)] border-[#C8E4D3]'
                    : 'bg-white border-[#E3E6E0] hover:bg-[#FAFBF9]'
                }`}
              >
                {task.completed ? (
                  <CheckSquare className="w-5 h-5 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-[#667067] shrink-0 mt-0.5" />
                )}
                <div className="min-w-0 flex-1">
                  <div className={`text-xs font-medium ${task.completed ? 'line-through text-[#4E564F]' : 'text-[#1A1D1A]'}`}>
                    {task.title}
                  </div>
                  <div className="text-[11px] text-[#667067] mt-0.5">
                    Room {task.roomNo} · {task.residentName} · {task.time}
                  </div>
                </div>
              </button>
            ))}

            {/* Resident Daily Attendance Roll Call */}
            <div className="bg-white p-3.5 rounded-2xl border border-[#E3E6E0] space-y-2">
              <div className="text-xs font-semibold text-[#1A1D1A]">Resident Attendance Roll Call</div>
              {residents.slice(0, 3).map((r) => (
                <div key={r.id} className="flex items-center justify-between text-xs py-1 border-b border-[#F0F2EE] last:border-0">
                  <span>Rm {r.roomNo} · {r.name}</span>
                  <button
                    onClick={() => toggleResidentAttendance(r.id)}
                    className={`px-2 py-0.5 text-[10px] font-semibold rounded cursor-pointer ${
                      r.residentPresentToday !== false ? 'bg-[#EEF5F0] text-[#16A34A]' : 'bg-[#FFFBEB] text-[#D97706]'
                    }`}
                  >
                    {r.residentPresentToday !== false ? 'Present' : 'Away'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'vitals' && (
          <form onSubmit={handleVitalsSubmit} className="bg-white p-4 rounded-2xl border border-[#E3E6E0] space-y-3">
            <div>
              <div className="text-xs font-semibold text-[#1A1D1A]">Log Daily Health Vitals & Photo</div>
              <div className="text-[11px] text-[#667067]">Room 104 · {residents[0].name}</div>
            </div>
            {vitalsSaved && (
              <div className="p-2.5 bg-[#EEF5F0] text-[#1E3B2F] text-xs rounded-xl flex items-center gap-1.5">
                <Check className="w-4 h-4" /> Synced to Family App & Admin
              </div>
            )}
            <div>
              <label className="block text-[11px] font-medium text-[#1A1D1A] mb-1">Blood Pressure</label>
              <input
                type="text"
                value={bpInput}
                onChange={(e) => setBpInput(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-xl font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#1A1D1A] mb-1">Blood Sugar</label>
              <input
                type="text"
                value={sugarInput}
                onChange={(e) => setSugarInput(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-xl font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#1A1D1A] mb-1">Mood / Energy</label>
              <select
                value={moodInput}
                onChange={(e) => setMoodInput(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-xl bg-white"
              >
                <option value="Cheerful">Cheerful</option>
                <option value="Calm">Calm</option>
                <option value="Tired">Slightly Tired</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#1A1D1A] mb-1">Nurse Note</label>
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="e.g. Appetite good, walked 15 mins"
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-xl"
              />
            </div>
            <label className="flex items-center justify-center gap-1.5 w-full py-2 bg-[#FAFBF9] border border-dashed border-[#B7C0B3] text-[#1E3B2F] text-xs font-medium rounded-xl cursor-pointer">
              <Camera className="w-3.5 h-3.5" />
              <span>{photoPreview ? 'Photo Attached (Change)' : 'Attach Activity Photo for Family'}</span>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>
            <button
              type="submit"
              className="w-full min-h-[44px] bg-[#1E3B2F] text-white text-xs font-semibold rounded-xl cursor-pointer"
            >
              Submit Health Report
            </button>
          </form>
        )}

        {activeTab === 'sos' && (
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#1A1D1A]">SOS Emergency Queue</div>
            {sosAlerts.length === 0 ? (
              <div className="bg-white p-5 rounded-2xl border border-[#E3E6E0] text-center text-xs text-[#667067]">
                No emergency alerts. Tap "Emergency SOS" in Resident App to test live dispatch.
              </div>
            ) : (
              sosAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3.5 rounded-2xl border ${
                    alert.status === 'Active' ? 'bg-[#FEF2F2] border-[#FCA5A5]' : 'bg-white border-[#E3E6E0]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1A1D1A]">
                      Room {alert.roomNo} · {alert.residentName}
                    </span>
                    <span className="text-[11px] font-mono text-[#667067]">{alert.triggeredAt}</span>
                  </div>
                  <div className="text-[11px] text-[#555E57] mt-1">
                    Status: {alert.status}{alert.resolvedBy ? ` by ${alert.resolvedBy}` : ''}
                  </div>
                  {alert.status === 'Active' && (
                    <button
                      onClick={() => resolveSosAlert(alert.id, nurseAnjali.name)}
                      className="mt-2.5 w-full min-h-[40px] bg-[#DC2626] text-white text-xs font-semibold rounded-xl cursor-pointer"
                    >
                      Acknowledge & Mark Resolved
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* STAFF PROFILE, ATTENDANCE & LEAVE REQUEST */}
        {activeTab === 'profile' && (
          <div className="space-y-3">
            <div className="bg-white p-4 rounded-2xl border border-[#E3E6E0] space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#D1D6CE] shrink-0">
                  <SafeImage src={ASSETS.nurseAnjali} alt={nurseAnjali.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#1A1D1A]">{nurseAnjali.name}</div>
                  <div className="text-[11px] font-mono text-[#667067]">{nurseAnjali.staffCode} · {nurseAnjali.role}</div>
                </div>
              </div>
              <div className="text-xs space-y-1 pt-2 border-t border-[#F0F2EE]">
                <div className="flex justify-between"><span className="text-[#667067]">Shift</span><span>{nurseAnjali.shift}</span></div>
                <div className="flex justify-between"><span className="text-[#667067]">Phone</span><span className="font-mono">{nurseAnjali.phone}</span></div>
                <div className="flex justify-between"><span className="text-[#667067]">Campus</span><span>Kumbakonam, TN</span></div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E3E6E0] space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1E3B2F]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Kumbakonam Campus Geofence Verified</span>
              </div>
              <div className="text-[11px] font-mono text-[#555E57]">
                Status: {nurseAnjali.checkedIn ? `Checked In at ${nurseAnjali.lastCheckIn}` : 'Checked Out'}
              </div>
              <button
                onClick={() => toggleStaffAttendance(nurseAnjali.id)}
                className={`w-full min-h-[44px] text-xs font-semibold rounded-xl cursor-pointer ${
                  nurseAnjali.checkedIn ? 'bg-[#FEF3C7] text-[#92400E]' : 'bg-[#1E3B2F] text-white'
                }`}
              >
                {nurseAnjali.checkedIn ? 'Check Out of Shift' : 'Check In with Location'}
              </button>
            </div>

            <form onSubmit={handleLeaveSubmit} className="bg-white p-4 rounded-2xl border border-[#E3E6E0] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1A1D1A]">Request Leave</span>
                {leaveSent && <span className="text-[11px] text-[#16A34A] font-medium">Sent to Admin</span>}
              </div>
              <input
                type="text"
                value={leaveDates}
                onChange={(e) => setLeaveDates(e.target.value)}
                placeholder="Date(s)"
                className="w-full px-3 py-1.5 text-xs border border-[#D1D6CE] rounded-lg"
              />
              <input
                type="text"
                required
                value={leaveReason}
                onChange={(e) => setLeaveReason(e.target.value)}
                placeholder="Reason for leave"
                className="w-full px-3 py-1.5 text-xs border border-[#D1D6CE] rounded-lg"
              />
              <button type="submit" className="w-full min-h-[40px] bg-[#1E3B2F] text-white text-xs font-semibold rounded-xl cursor-pointer">
                Submit Leave Request
              </button>
              {leaveRequests.filter((l) => l.staffId === nurseAnjali.id).map((lv) => (
                <div key={lv.id} className="text-[11px] flex justify-between pt-1 border-t border-[#F0F2EE]">
                  <span>{lv.dates}</span>
                  <span className="font-medium text-[#1E3B2F]">{lv.status}</span>
                </div>
              ))}
            </form>
          </div>
        )}
      </div>

      {/* Bottom Tab Bar */}
      <nav className="absolute bottom-0 left-0 right-0 h-15 bg-white/95 backdrop-blur-md border-t border-[#E3E6E0] grid grid-cols-4 items-center px-1">
        {[
          { id: 'duties' as StaffTab, label: 'Duties', icon: ClipboardCheck },
          { id: 'vitals' as StaffTab, label: 'Vitals', icon: HeartPulse },
          { id: 'sos' as StaffTab, label: 'SOS', icon: AlertTriangle },
          { id: 'profile' as StaffTab, label: 'Profile', icon: User },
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
    </div>
  );
};
