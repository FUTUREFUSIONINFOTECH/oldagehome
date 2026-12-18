import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  CalendarClock,
  Check,
  CheckCircle2,
  Droplets,
  HeartHandshake,
  Home,
  Music,
  Newspaper,
  Pause,
  Phone,
  Pill,
  Play,
  Save,
  Smile,
  Sparkles,
  Sun,
  User,
  Utensils,
  Video,
  Volume2,
  X,
} from 'lucide-react';
import { ASSETS, TRUST_INFO, useCareSystem } from '../../context/CareSystemContext';
import { DonationRecord } from '../../types/care';
import { SafeImage } from '../SafeImage';

type ResidentTab = 'home' | 'meds' | 'media' | 'more';
type LangMode = 'en' | 'ta';

const MOOD_OPTIONS = [
  { id: 'Happy', en: 'Happy', ta: 'மகிழ்ச்சி' },
  { id: 'Peaceful', en: 'Peaceful', ta: 'அமைதி' },
  { id: 'Need Rest', en: 'Need Rest', ta: 'ஓய்வு' },
  { id: 'Not Well', en: 'Not Well', ta: 'உடல்நலமில்லை' },
];

export const ResidentAppView: React.FC = () => {
  const {
    residents,
    staff,
    medicines,
    foodMenu,
    sosAlerts,
    notifications,
    mediaItems,
    newsItems,
    triggerSosAlert,
    updateMedicineStatus,
    updateResidentContact,
    logResidentMood,
    logResidentHydration,
    submitServiceRequest,
    submitDonation,
  } = useCareSystem();

  const [activeTab, setActiveTab] = useState<ResidentTab>('home');
  const [lang, setLang] = useState<LangMode>('en');
  const [callingTarget, setCallingTarget] = useState<{ label: string; phone: string } | null>(null);
  const [playingTrack, setPlayingTrack] = useState<string | null>(null);
  const [playSeconds, setPlaySeconds] = useState(0);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [waterGlasses, setWaterGlasses] = useState(4);
  const [quickReqSent, setQuickReqSent] = useState<string | null>(null);

  // Resident App Online Donation State
  const [donAmount, setDonAmount] = useState(1000);
  const [donPurpose, setDonPurpose] = useState<DonationRecord['purpose']>('Food Sponsorship');
  const [donMethod, setDonMethod] = useState<DonationRecord['paymentMethod']>('UPI');
  const [donReceipt, setDonReceipt] = useState<DonationRecord | null>(null);

  const arjun = residents.find((r) => r.id === 'res-1') || residents[0];
  const savedPartnerName = arjun.partnerName || arjun.familyName;
  const savedPartnerPhone = arjun.partnerPhone || arjun.familyPhone;
  const nursePhone = staff[0]?.phone || '+91 98422 11840';
  const toTelHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

  const [partnerNameDraft, setPartnerNameDraft] = useState(savedPartnerName);
  const [partnerPhoneDraft, setPartnerPhoneDraft] = useState(savedPartnerPhone);
  const [contactSavedBanner, setContactSavedBanner] = useState(false);

  const activeSos = sosAlerts.find((a) => a.residentId === arjun.id && a.status === 'Active');
  const myMedicines = medicines.filter((m) => m.residentId === arjun.id);

  useEffect(() => {
    if (!playingTrack) {
      setPlaySeconds(0);
      return;
    }
    const timer = setInterval(() => {
      setPlaySeconds((prev) => (prev >= 120 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [playingTrack]);

  const speakText = (id: string, text: string) => {
    setSpeakingId(id);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.rate = 0.85;
        window.speechSynthesis.speak(utter);
      } catch {
        // Ignore speech synthesis restrictions
      }
    }
    setTimeout(() => setSpeakingId(null), 3200);
  };

  const handleWaterAdd = () => {
    const next = Math.min(8, waterGlasses + 1);
    setWaterGlasses(next);
    logResidentHydration(arjun.id, next);
  };

  const handleQuickCare = (label: string, type: 'Doctor Visit' | 'Special Food') => {
    submitServiceRequest({
      residentId: arjun.id,
      residentName: arjun.name,
      type,
      note: `Requested by ${arjun.name} (Room ${arjun.roomNo}) from Resident App: ${label}`,
    });
    setQuickReqSent(label);
    setTimeout(() => setQuickReqSent(null), 2200);
  };

  const handleResidentDonate = (e: React.FormEvent) => {
    e.preventDefault();
    const rec = submitDonation({
      donorName: `${arjun.name} (Rm ${arjun.roomNo})`,
      phone: arjun.familyPhone,
      amount: donAmount,
      purpose: donPurpose,
      paymentMethod: donMethod,
      source: 'Resident App',
    });
    setDonReceipt(rec);
  };

  const t = {
    namaste: lang === 'ta' ? 'வணக்கம் · அறை' : 'Namaste · Room',
    sosTitle: activeSos
      ? lang === 'ta'
        ? 'அவசர உதவி அனுப்பப்பட்டது'
        : 'SOS ALERT SENT'
      : lang === 'ta'
      ? 'அவசர உதவி (SOS)'
      : 'TAP FOR EMERGENCY SOS',
    sosSub: activeSos
      ? `Nurse Anjali & Admin notified at ${activeSos.triggeredAt}`
      : lang === 'ta'
      ? 'செவிலியர், நிர்வாகம் & குடும்பத்திற்கு தகவல் செல்லும்'
      : 'Alerts Nurse Anjali, Admin & Daughter Meera',
    callFamily: lang === 'ta' ? 'குடும்பத்தை அழை' : 'Call Family',
    callNurse: lang === 'ta' ? 'செவிலியரை அழை' : 'Call Nurse',
    moodTitle: lang === 'ta' ? 'இன்று எப்படி உணர்கிறீர்கள்?' : 'How are you feeling today?',
  };

  return (
    <div className="relative h-full flex flex-col bg-[#FFFDF8] text-[#111511]">
      {/* High-Contrast Sticky Top Header with Brand Logo & Language Switch */}
      <div className="px-3.5 py-2.5 bg-white border-b-2 border-[#E3E1D8] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={ASSETS.brandLogo}
            alt="KR Memorial Trust"
            referrerPolicy="no-referrer"
            className="w-12 h-12 object-contain rounded-xl bg-white border border-[#DCD9CE] p-0.5 shrink-0"
          />
          <div className="min-w-0">
            <div className="text-[11px] font-bold tracking-tight truncate">
              <span className="text-[var(--brand-primary)]">KR Memorial</span>{' '}
              <span className="text-[var(--brand-accent)]">Trust</span>
            </div>
            <div className="text-[11px] font-medium text-[#475248] truncate">
              {t.namaste} {arjun.roomNo}
            </div>
            <div className="text-sm font-bold text-[#111511] truncate">{arjun.name}</div>
          </div>
        </div>

        <button
          onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
          className="min-h-[40px] px-2.5 py-1 bg-[var(--brand-soft)] border border-[#C8E4D3] text-[var(--brand-primary)] rounded-xl text-xs font-bold shrink-0 cursor-pointer"
        >
          {lang === 'en' ? 'தமிழ்' : 'English'}
        </button>
      </div>

      {/* Scrollable Tab Content */}
      <div className="flex-1 overflow-y-auto viewport-scroll p-3.5 space-y-3.5 pb-20">
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <>
            {/* Giant SOS Emergency Button */}
            <button
              onClick={() => triggerSosAlert(arjun.id)}
              className={`w-full min-h-[78px] rounded-2xl p-3.5 flex items-center justify-center gap-3 text-left transition-transform active:scale-[0.98] cursor-pointer shadow-md ${
                activeSos
                  ? 'bg-[#991B1B] text-white border-2 border-[#FCA5A5]'
                  : 'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
              }`}
            >
              <AlertTriangle className="w-8 h-8 shrink-0" />
              <div>
                <div className="text-base font-bold leading-tight">{t.sosTitle}</div>
                <div className="text-xs text-[#FEE2E2] mt-0.5">{t.sosSub}</div>
              </div>
            </button>

            {/* One-Tap Direct Normal Voice Call to Saved Partner/Family & Nurse */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-0.5">
                <span className="text-[11px] font-bold text-[#475248]">
                  {lang === 'ta' ? 'நேரடி வாய்ஸ் கால் (சேமித்த எண்)' : 'Direct Voice Call (Saved Contact)'}
                </span>
                <button
                  onClick={() => {
                    setPartnerNameDraft(savedPartnerName);
                    setPartnerPhoneDraft(savedPartnerPhone);
                    setActiveTab('more');
                  }}
                  className="text-[11px] font-bold text-[var(--brand-primary)] underline cursor-pointer"
                >
                  {lang === 'ta' ? 'எண் மாற்று' : 'Set / Edit No.'}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={toTelHref(savedPartnerPhone)}
                  onClick={() => setCallingTarget({ label: savedPartnerName, phone: savedPartnerPhone })}
                  className="min-h-[68px] bg-[var(--brand-primary)] text-white rounded-2xl p-2.5 flex flex-col items-center justify-center gap-0.5 text-center cursor-pointer active:scale-[0.98]"
                >
                  <Phone className="w-5 h-5" />
                  <span className="text-sm font-bold leading-tight">{t.callFamily}</span>
                  <span className="text-[10px] opacity-90 font-mono truncate max-w-full">{savedPartnerPhone}</span>
                </a>
                <a
                  href={toTelHref(nursePhone)}
                  onClick={() => setCallingTarget({ label: 'Nurse Anjali', phone: nursePhone })}
                  className="min-h-[68px] bg-[var(--brand-secondary)] text-white rounded-2xl p-2.5 flex flex-col items-center justify-center gap-0.5 text-center cursor-pointer active:scale-[0.98]"
                >
                  <Phone className="w-5 h-5" />
                  <span className="text-sm font-bold leading-tight">{t.callNurse}</span>
                  <span className="text-[10px] opacity-90 font-mono truncate max-w-full">{nursePhone}</span>
                </a>
              </div>
            </div>

            {/* Daily Mood Check-In (Syncs to Family & Admin) */}
            <div className="bg-[var(--brand-soft)] border-2 border-[#C8E4D3] rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-[#111511]">
                  <Smile className="w-4 h-4 text-[var(--brand-primary)]" />
                  <span>{t.moodTitle}</span>
                </div>
                <span className="text-xs font-semibold text-[var(--brand-primary)]">{arjun.mood}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {MOOD_OPTIONS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => logResidentMood(arjun.id, m.id)}
                    className={`min-h-[44px] px-2.5 py-2 rounded-xl border-2 text-xs font-bold cursor-pointer transition-colors ${
                      arjun.mood === m.id
                        ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]'
                        : 'bg-white text-[#111511] border-[#DCD9CE]'
                    }`}
                  >
                    {lang === 'ta' ? m.ta : m.en}
                  </button>
                ))}
              </div>
            </div>

            {/* Daily Hydration Counter */}
            <div className="bg-white border-2 border-[#DCD9CE] rounded-2xl p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#111511]">Water Today</div>
                  <div className="text-xs font-mono font-bold text-[#1D4ED8] tabular-nums">
                    {waterGlasses} / 8 Glasses
                  </div>
                </div>
              </div>
              <button
                onClick={handleWaterAdd}
                className="min-h-[44px] px-3.5 py-2 bg-[#1D4ED8] text-white rounded-xl text-xs font-bold cursor-pointer shrink-0"
              >
                +1 Glass
              </button>
            </div>

            {/* One-Tap Service Requests */}
            <div className="bg-white border-2 border-[#DCD9CE] rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-[#111511]">
                  <Sparkles className="w-4 h-4 text-[#EA580C]" />
                  <span>Quick Room Assistance</span>
                </div>
                {quickReqSent && <span className="text-xs font-bold text-[#16A34A]">Sent!</span>}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleQuickCare('Warm Herbal Tea', 'Special Food')}
                  className="min-h-[48px] p-2 bg-[#FAF9F5] border border-[#DCD9CE] rounded-xl text-[11px] font-bold text-[#111511] cursor-pointer"
                >
                  Tea / Water
                </button>
                <button
                  onClick={() => handleQuickCare('Room Housekeeping', 'Special Food')}
                  className="min-h-[48px] p-2 bg-[#FAF9F5] border border-[#DCD9CE] rounded-xl text-[11px] font-bold text-[#111511] cursor-pointer"
                >
                  Room Clean
                </button>
                <button
                  onClick={() => handleQuickCare('Doctor Visit Checkup', 'Doctor Visit')}
                  className="min-h-[48px] p-2 bg-[#FAF9F5] border border-[#DCD9CE] rounded-xl text-[11px] font-bold text-[#111511] cursor-pointer"
                >
                  Doctor Visit
                </button>
              </div>
            </div>

            {/* Today's Food Menu */}
            <div className="bg-[var(--brand-accent-soft)] border-2 border-[#FED7AA] rounded-2xl p-3.5 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#111511]">
                <Utensils className="w-4 h-4 text-[var(--brand-accent)]" />
                <span>Today's Menu</span>
              </div>
              <div className="text-xs text-[#2C332D] leading-snug">
                <span className="font-bold">Breakfast:</span> {foodMenu.breakfast}
              </div>
              <div className="text-xs text-[#2C332D] leading-snug">
                <span className="font-bold">Lunch:</span> {foodMenu.lunch}
              </div>
              <div className="text-xs text-[#2C332D] leading-snug">
                <span className="font-bold">Dinner:</span> {foodMenu.dinner}
              </div>
            </div>
          </>
        )}

        {/* MEDS & CARE TAB */}
        {activeTab === 'meds' && (
          <>
            {/* My Vitals & Doctor Visit */}
            <div className="bg-white border-2 border-[#DCD9CE] rounded-2xl p-3.5 space-y-2">
              <div className="text-sm font-bold text-[#111511]">Today's Health Check</div>
              <div className="grid grid-cols-2 gap-2 text-center bg-[#FAF9F5] p-2.5 rounded-xl border border-[#DCD9CE]">
                <div>
                  <div className="text-xs text-[#475248]">Blood Pressure</div>
                  <div className="text-base font-bold font-mono tabular-nums text-[#1E3B2F]">{arjun.bp}</div>
                </div>
                <div>
                  <div className="text-xs text-[#475248]">Blood Sugar</div>
                  <div className="text-base font-bold font-mono tabular-nums text-[#1E3B2F]">{arjun.sugar}</div>
                </div>
              </div>
              <div className="text-xs text-[#475248] font-medium">
                Next Doctor Visit: {arjun.nextDoctorVisit}
              </div>
            </div>

            {/* Detailed Medicines with Voice Alert & Self-Confirm */}
            <div className="bg-white border-2 border-[#DCD9CE] rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#111511]">
                <Pill className="w-4 h-4 text-[#1E3B2F]" />
                <span>My Medicines ({myMedicines.length})</span>
              </div>
              {myMedicines.map((med) => (
                <div key={med.id} className="p-3 bg-[#FAF9F5] border border-[#DCD9CE] rounded-xl space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-base font-bold text-[#1E3B2F]">{med.medicineName}</div>
                      <div className="text-xs font-semibold text-[#475248]">
                        {med.dosage} · {med.timeSlot}
                      </div>
                    </div>
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded ${
                        med.status === 'Given'
                          ? 'bg-[#EEF5F0] text-[#16A34A]'
                          : 'bg-[#FFFBEB] text-[#D97706]'
                      }`}
                    >
                      {med.status}
                    </span>
                  </div>
                  {med.instructions && <div className="text-xs text-[#475248]">{med.instructions}</div>}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() =>
                        speakText(
                          med.id,
                          `Namaste Arjun ji. Medicine ${med.medicineName}, ${med.dosage}, for ${med.timeSlot}. ${med.instructions || ''}`
                        )
                      }
                      className="min-h-[40px] px-3 py-1 bg-[#EEF5F0] text-[#1E3B2F] rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      {speakingId === med.id ? 'Speaking...' : 'Read Aloud'}
                    </button>
                    {med.status !== 'Given' && (
                      <button
                        onClick={() => updateMedicineStatus(med.id, 'Given')}
                        className="min-h-[40px] px-3 py-1 bg-[#1E3B2F] text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                        I Took This
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Full Daily Schedule */}
            <div className="bg-white border-2 border-[#DCD9CE] rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#111511]">
                <CalendarClock className="w-4 h-4 text-[#1E3B2F]" />
                <span>Daily Routine Schedule</span>
              </div>
              <div className="space-y-1.5 text-xs text-[#2C332D]">
                <div className="flex justify-between py-1 border-b border-[#F0EFE9]"><span>Morning Prayer & Yoga</span><span className="font-mono font-bold">06:30 AM</span></div>
                <div className="flex justify-between py-1 border-b border-[#F0EFE9]"><span>Breakfast & Morning Meds</span><span className="font-mono font-bold">08:00 AM</span></div>
                <div className="flex justify-between py-1 border-b border-[#F0EFE9]"><span>Courtyard Walk & Tea</span><span className="font-mono font-bold">10:00 AM</span></div>
                <div className="flex justify-between py-1 border-b border-[#F0EFE9]"><span>Lunch & Rest</span><span className="font-mono font-bold">12:30 PM</span></div>
                <div className="flex justify-between py-1 border-b border-[#F0EFE9]"><span>Evening Bhajans & Snacks</span><span className="font-mono font-bold">05:00 PM</span></div>
                <div className="flex justify-between py-1"><span>Light Dinner & Night Meds</span><span className="font-mono font-bold">07:30 PM</span></div>
              </div>
            </div>
          </>
        )}

        {/* BHANJANS, VIDEOS & NEWS TAB */}
        {activeTab === 'media' && (
          <>
            {/* Devotional Videos & Bhajans */}
            <div className="bg-white border-2 border-[#DCD9CE] rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#111511]">
                <Music className="w-4 h-4 text-[#1E3B2F]" />
                <span>Bhajans, Old Songs & Devotional Videos</span>
              </div>
              {mediaItems.map((item) => {
                const isPlaying = playingTrack === item.id;
                return (
                  <div key={item.id} className="space-y-1.5">
                    <button
                      onClick={() => setPlayingTrack(isPlaying ? null : item.id)}
                      className={`w-full min-h-[54px] px-3 py-2.5 rounded-xl border-2 flex items-center justify-between gap-2 text-left cursor-pointer ${
                        isPlaying ? 'bg-[#1E3B2F] text-white border-[#1E3B2F]' : 'bg-[#FAF9F5] text-[#111511] border-[#DCD9CE]'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {item.kind === 'Video' ? <Video className="w-4 h-4 shrink-0" /> : <Music className="w-4 h-4 shrink-0" />}
                        <span className="text-xs font-bold leading-snug">{item.title}</span>
                      </div>
                      <span className="flex items-center gap-1.5 text-xs font-mono shrink-0">
                        {isPlaying ? `0:${String(playSeconds).padStart(2, '0')}` : item.duration}
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </span>
                    </button>
                    {isPlaying && (
                      <div className="w-full h-1.5 bg-[#E3E1D8] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#EA580C] transition-all"
                          style={{ width: `${Math.min(100, (playSeconds / 120) * 100 + 8)}%` }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Today's News & Weather with Voice Readout */}
            <div className="bg-white border-2 border-[#DCD9CE] rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#111511]">
                <Newspaper className="w-4 h-4 text-[#1E3B2F]" />
                <span>Today's News & Campus Weather</span>
              </div>
              {newsItems.map((nw) => (
                <div key={nw.id} className="p-3 bg-[#FAF9F5] border border-[#DCD9CE] rounded-xl space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E3B2F]">
                    <Sun className="w-3.5 h-3.5 shrink-0" />
                    <span>{nw.title}</span>
                  </div>
                  <div className="text-xs text-[#2C332D] leading-relaxed">{nw.summary}</div>
                  <button
                    onClick={() => speakText(nw.id, `${nw.title}. ${nw.summary}`)}
                    className="min-h-[36px] px-2.5 py-1 bg-[#EEF5F0] text-[#1E3B2F] rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {speakingId === nw.id ? 'Reading...' : 'Listen to News'}
                  </button>
                </div>
              ))}
            </div>

            {/* Campus Notice Board (Synced from Admin Notifications) */}
            <div className="bg-white border-2 border-[#DCD9CE] rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#111511]">
                <Bell className="w-4 h-4 text-[#EA580C]" />
                <span>Campus Announcements</span>
              </div>
              {notifications.slice(0, 3).map((n) => (
                <div key={n.id} className="p-2.5 bg-[#FAF9F5] border border-[#DCD9CE] rounded-xl">
                  <div className="text-xs font-bold text-[#1E3B2F]">{n.title}</div>
                  <div className="text-xs text-[#475248] mt-0.5">{n.message}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* PROFILE & DONATE ONLINE TAB */}
        {activeTab === 'more' && (
          <>
            {/* My Resident Profile Card */}
            <div className="bg-white border-2 border-[#DCD9CE] rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#DCD9CE] shrink-0">
                  <SafeImage src={ASSETS.residentArjun} alt={arjun.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-base font-bold text-[#111511]">{arjun.name}</div>
                  <div className="text-xs text-[#475248]">Room {arjun.roomNo} · Age {arjun.age} · Blood {arjun.bloodGroup}</div>
                </div>
              </div>
              <div className="space-y-1.5 text-xs pt-2 border-t border-[#E3E1D8]">
                <div><span className="font-bold">Health:</span> {arjun.healthConditions.join(', ')}</div>
                <div><span className="font-bold">Allergies:</span> {arjun.allergies}</div>
                <div><span className="font-bold">Assigned Nurse:</span> {arjun.assignedNurse} ({nursePhone})</div>
                <div><span className="font-bold">Saved Call Contact:</span> {savedPartnerName} ({savedPartnerPhone})</div>
                <div><span className="font-bold">Campus:</span> Kumbakonam ({TRUST_INFO.regNo})</div>
              </div>
            </div>

            {/* Save Resident Partner / Family Number for One-Tap Direct Voice Call */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!partnerPhoneDraft.trim()) return;
                updateResidentContact(arjun.id, {
                  partnerName: partnerNameDraft || arjun.familyName,
                  partnerPhone: partnerPhoneDraft,
                });
                setContactSavedBanner(true);
                setTimeout(() => setContactSavedBanner(false), 2500);
              }}
              className="bg-white border-2 border-[#DCD9CE] rounded-2xl p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-[#111511]">
                  <Phone className="w-4 h-4 text-[var(--brand-primary)]" />
                  <span>{lang === 'ta' ? 'கால் செய்ய வேண்டிய எண்' : 'Saved Voice Call Number'}</span>
                </div>
                {contactSavedBanner && (
                  <span className="text-[11px] font-bold text-[#16A34A]">Saved!</span>
                )}
              </div>
              <p className="text-[11px] text-[#475248]">
                {lang === 'ta'
                  ? 'ரெசிடென்ட் பார்னர் / குடும்ப எண்ணை சேமிக்கவும். Call பட்டனை அமுக்கியதும் நேரடியாக நார்மல் கால் போகும்.'
                  : 'Save your partner or family phone number here. Tapping Call dials this number directly as a normal voice call.'}
              </p>
              <input
                type="text"
                value={partnerNameDraft}
                onChange={(e) => setPartnerNameDraft(e.target.value)}
                placeholder="Partner / Family Name"
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-xl bg-[#FAF9F5]"
              />
              <input
                type="tel"
                required
                value={partnerPhoneDraft}
                onChange={(e) => setPartnerPhoneDraft(e.target.value)}
                placeholder="+91 98424 44120"
                className="w-full px-3 py-2 text-sm font-mono border border-[#D1D6CE] rounded-xl bg-[#FAF9F5]"
              />
              <button
                type="submit"
                className="w-full min-h-[44px] bg-[var(--brand-primary)] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                {lang === 'ta' ? 'எண்ணை சேமி' : 'Save Contact Number'}
              </button>
            </form>

            {/* Donate Online (80G Receipt) */}
            <div className="bg-white border-2 border-[#DCD9CE] rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-base font-bold text-[#111511]">
                <HeartHandshake className="w-5 h-5 text-[#EA580C]" />
                <span>Donate Online (80G Receipt)</span>
              </div>

              {donReceipt ? (
                <div className="bg-[#EEF5F0] border-2 border-[#1E3B2F] rounded-2xl p-3.5 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#1E3B2F]">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Thank You for Your Donation!</span>
                  </div>
                  <div className="text-xs text-[#1A1D1A]">
                    Amount: <span className="font-bold">₹{donReceipt.amount.toLocaleString('en-IN')}</span> ({donReceipt.purpose})
                  </div>
                  <div className="text-[11px] font-mono text-[#3C5446]">
                    80G Receipt: {donReceipt.receiptNo} · Synced to Admin
                  </div>
                  <button
                    onClick={() => setDonReceipt(null)}
                    className="w-full min-h-[40px] bg-[#1E3B2F] text-white text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Make Another Donation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleResidentDonate} className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {(['Food Sponsorship', 'Medicine Fund', 'Room Sponsor', 'Monthly Care'] as const).map((p) => (
                      <button
                        type="button"
                        key={p}
                        onClick={() => setDonPurpose(p)}
                        className={`min-h-[44px] px-2 text-xs font-bold rounded-xl border-2 cursor-pointer ${
                          donPurpose === p ? 'bg-[#1E3B2F] text-white border-[#1E3B2F]' : 'bg-[#FAF9F5] border-[#DCD9CE]'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[500, 1000, 2500, 5000].map((amt) => (
                      <button
                        type="button"
                        key={amt}
                        onClick={() => setDonAmount(amt)}
                        className={`min-h-[44px] text-xs font-bold rounded-xl border-2 tabular-nums cursor-pointer ${
                          donAmount === amt ? 'bg-[#EA580C] text-white border-[#EA580C]' : 'bg-[#FAF9F5] border-[#DCD9CE]'
                        }`}
                      >
                        ₹{amt.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(['UPI', 'Card', 'Net Banking'] as const).map((m) => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setDonMethod(m)}
                        className={`min-h-[40px] text-xs font-bold rounded-xl border-2 cursor-pointer ${
                          donMethod === m ? 'bg-[#1E3B2F] text-white border-[#1E3B2F]' : 'bg-[#FAF9F5] border-[#DCD9CE]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                  <button
                    type="submit"
                    className="w-full min-h-[50px] bg-[#EA580C] text-white rounded-xl text-sm font-bold cursor-pointer"
                  >
                    Donate ₹{donAmount.toLocaleString('en-IN')} Now
                  </button>
                </form>
              )}
            </div>
          </>
        )}
      </div>

      {/* Senior-Friendly Large-Font Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t-2 border-[#DCD9CE] grid grid-cols-4 items-center px-1">
        {[
          { id: 'home' as ResidentTab, label: lang === 'ta' ? 'முகப்பு' : 'Home', icon: Home },
          { id: 'meds' as ResidentTab, label: lang === 'ta' ? 'மருந்து' : 'Meds', icon: Pill },
          { id: 'media' as ResidentTab, label: lang === 'ta' ? 'பாடல்' : 'Media', icon: Music },
          { id: 'more' as ResidentTab, label: lang === 'ta' ? 'சுயவிவரம்' : 'Profile', icon: User },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                active ? 'text-[var(--brand-primary)] font-bold' : 'text-[#555E57]'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="text-[11px] font-bold">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Direct Normal Voice Call Overlay */}
      {callingTarget && (
        <div className="absolute inset-0 z-30 bg-[var(--brand-primary)] text-white p-6 flex flex-col items-center justify-between text-center">
          <div className="pt-8">
            <div className="text-sm opacity-85">Normal Voice Call · Dialing...</div>
            <div className="text-2xl font-bold mt-2">{callingTarget.label}</div>
            <div className="text-base font-mono mt-1.5 tabular-nums opacity-95">{callingTarget.phone}</div>
          </div>
          <div className="w-24 h-24 rounded-full bg-white/15 flex items-center justify-center">
            <Phone className="w-10 h-10" />
          </div>
          <div className="w-full space-y-2.5">
            <a
              href={toTelHref(callingTarget.phone)}
              className="w-full min-h-[48px] bg-white/20 rounded-2xl text-sm font-bold flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Dial {callingTarget.phone}
            </a>
            <button
              onClick={() => setCallingTarget(null)}
              className="w-full min-h-[56px] bg-[#DC2626] rounded-2xl text-base font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <X className="w-5 h-5" />
              End Call
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
