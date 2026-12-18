import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  FileText,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Newspaper,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Trash2,
  Upload,
  Utensils,
  X,
} from 'lucide-react';
import { ASSETS, TRUST_INFO, useCareSystem } from '../../context/CareSystemContext';
import { SafeImage } from '../SafeImage';
import { DonationRecord, UploadedDocument, WebsitePage } from '../../types/care';

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const PublicWebsiteView: React.FC = () => {
  const {
    websitePage,
    setWebsitePage,
    rooms,
    foodMenu,
    newsItems,
    submitAdmissionLead,
    submitDonation,
    setMobilePersona,
    setFamilyLoggedIn,
    setMonitorPlatform,
    setAdminSection,
  } = useCareSystem();

  // Admission Form State + Real File Upload Logic
  const [admName, setAdmName] = useState('');
  const [admAge, setAdmAge] = useState('72');
  const [admGender, setAdmGender] = useState<'Male' | 'Female'>('Male');
  const [admRoom, setAdmRoom] = useState('Single Suite (AC)');
  const [admHealth, setAdmHealth] = useState('');
  const [admContact, setAdmContact] = useState('');
  const [aadharDoc, setAadharDoc] = useState<UploadedDocument | undefined>(undefined);
  const [medicalDoc, setMedicalDoc] = useState<UploadedDocument | undefined>(undefined);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [admSuccess, setAdmSuccess] = useState<string | null>(null);

  // Donation State
  const [donName, setDonName] = useState('');
  const [donPhone, setDonPhone] = useState('');
  const [donAmount, setDonAmount] = useState(5000);
  const [donPurpose, setDonPurpose] = useState<DonationRecord['purpose']>('Food Sponsorship');
  const [donMethod, setDonMethod] = useState<DonationRecord['paymentMethod']>('UPI');
  const [donReceipt, setDonReceipt] = useState<DonationRecord | null>(null);

  // Family Portal Login / Register Modal on Website
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginPhone, setLoginPhone] = useState('+91 98424 44120');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('4829');

  // Contact / WhatsApp Quick Enquiry State
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [waName, setWaName] = useState('');
  const [waPhone, setWaPhone] = useState('');
  const [waMsg, setWaMsg] = useState('I would like to schedule a campus visit in Kumbakonam.');
  const [waSent, setWaSent] = useState(false);

  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactNote, setContactNote] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  const navItems: { id: WebsitePage; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'rooms', label: 'Rooms' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'admission', label: 'Admission' },
    { id: 'donate', label: 'Donate' },
    { id: 'news', label: 'News' },
  ];

  const handleFilePick = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (doc: UploadedDocument | undefined) => void
  ) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('File must be smaller than 10 MB.');
      return;
    }
    const isImage = file.type.startsWith('image/');
    if (isImage) {
      const reader = new FileReader();
      reader.onload = () => {
        setter({
          name: file.name,
          size: formatFileSize(file.size),
          type: file.type,
          previewUrl: typeof reader.result === 'string' ? reader.result : undefined,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setter({
        name: file.name,
        size: formatFileSize(file.size),
        type: file.type || 'application/pdf',
      });
    }
  };

  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!admName.trim() || !admContact.trim()) return;
    if (!aadharDoc || !medicalDoc) {
      setUploadError('Please upload both Aadhar Card and Recent Medical Report files before submitting.');
      return;
    }
    setUploadError(null);
    const lead = submitAdmissionLead({
      applicantName: admName.trim(),
      age: Number(admAge) || 70,
      gender: admGender,
      roomPreference: admRoom,
      healthCondition: admHealth.trim() || 'Routine senior care',
      familyContact: admContact.trim(),
      source: 'Admission Form',
      notes: `Uploaded: ${aadharDoc.name} (${aadharDoc.size}) & ${medicalDoc.name} (${medicalDoc.size})`,
      aadharFile: aadharDoc,
      medicalReportFile: medicalDoc,
    });
    setAdmSuccess(lead.id);
    setAdmName('');
    setAdmHealth('');
    setAdmContact('');
    setAadharDoc(undefined);
    setMedicalDoc(undefined);
  };

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donName.trim() || donAmount <= 0) return;
    const rec = submitDonation({
      donorName: donName.trim(),
      phone: donPhone.trim() || TRUST_INFO.phone,
      amount: donAmount,
      purpose: donPurpose,
      paymentMethod: donMethod,
      source: 'Website',
    });
    setDonReceipt(rec);
    setDonName('');
    setDonPhone('');
  };

  const handleWhatsappSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waName.trim() || !waPhone.trim()) return;
    submitAdmissionLead({
      applicantName: waName.trim(),
      age: 70,
      gender: 'Female',
      roomPreference: 'Visit / Enquiry',
      healthCondition: waMsg,
      familyContact: waPhone.trim(),
      source: 'Website Enquiry',
      notes: 'Received via Website WhatsApp Widget (Kumbakonam)',
    });
    setWaSent(true);
    setTimeout(() => {
      setWaSent(false);
      setWhatsappOpen(false);
      setWaName('');
      setWaPhone('');
    }, 2200);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;
    submitAdmissionLead({
      applicantName: contactName.trim(),
      age: 75,
      gender: 'Male',
      roomPreference: 'General Enquiry',
      healthCondition: contactNote || 'Requested callback',
      familyContact: contactPhone.trim(),
      source: 'Website Enquiry',
      notes: 'Submitted via Kumbakonam Contact Page',
    });
    setContactSuccess(true);
    setContactName('');
    setContactPhone('');
    setContactNote('');
  };

  const handleFamilyPortalLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      setOtpSent(true);
      return;
    }
    setFamilyLoggedIn(true);
    setMobilePersona('family');
    setLoginModalOpen(false);
    setOtpSent(false);
  };

  return (
    <div className="relative bg-[#FAFBF9] text-[#1A1D1A] min-h-full flex flex-col">
      {/* Top Bar Contract: Brand Logo + Name — Nav Links — Primary CTA */}
      <header className="sticky top-0 z-20 bg-[#FAFBF9]/95 backdrop-blur-sm border-b border-[#E3E6E0] px-5 py-2.5 flex items-center justify-between gap-4">
        <button
          onClick={() => setWebsitePage('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <img
            src={ASSETS.brandLogo}
            alt="KR Memorial Trust"
            referrerPolicy="no-referrer"
            className="h-12 w-12 object-contain rounded-lg bg-white border border-[#E3E6E0] p-0.5 shrink-0"
          />
          <span className="text-base font-bold tracking-tight">
            <span className="text-[var(--brand-primary)]">KR Memorial</span>{' '}
            <span className="text-[var(--brand-accent)]">Trust</span>
          </span>
        </button>

        <nav className="flex items-center gap-4 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setWebsitePage(item.id)}
              className={`text-xs font-medium whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                websitePage === item.id
                  ? 'text-[var(--brand-primary)] border-b-2 border-[var(--brand-primary)]'
                  : 'text-[#555E57] hover:text-[#1A1D1A]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => setWebsitePage('contact')}
            className={`text-xs font-medium whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              websitePage === 'contact'
                ? 'text-[var(--brand-primary)] border-b-2 border-[var(--brand-primary)]'
                : 'text-[#555E57] hover:text-[#1A1D1A]'
            }`}
          >
            Contact
          </button>
        </nav>

        <button
          onClick={() => setLoginModalOpen(true)}
          className="px-3.5 py-2 text-xs font-medium bg-[var(--brand-primary)] text-white rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          Family Login
        </button>
      </header>

      {/* Page Body */}
      <div className="flex-1">
        {websitePage === 'home' && (
          <div>
            {/* Hero Section */}
            <section className="px-6 pt-7 pb-8 border-b border-[#E3E6E0]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-between py-2">
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={ASSETS.brandLogo}
                        alt="KR Memorial Trust Logo"
                        referrerPolicy="no-referrer"
                        className="w-24 h-24 object-contain rounded-2xl bg-white border border-[#E3E6E0] p-1.5 shadow-sm shrink-0"
                      />
                      <div>
                        <div className="text-base font-bold tracking-tight">
                          <span className="text-[var(--brand-primary)]">KR Memorial</span>{' '}
                          <span className="text-[var(--brand-accent)]">Trust</span>
                        </div>
                        <div className="text-xs font-semibold text-[#166534]">Senior Care & Living · Home Beyond Home</div>
                        <p className="text-xs text-[#555E57] mt-1">
                          Kumbakonam, Tamil Nadu · {TRUST_INFO.regNo}
                        </p>
                      </div>
                    </div>
                    <h1
                      className="text-3xl leading-[1.15] font-semibold text-[#1A1D1A] tracking-tight mb-4"
                      style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
                    >
                      Dignified senior living shaped by loving Tamil Nadu hospitality and 24x7 medical care.
                    </h1>
                    <p className="text-sm leading-relaxed text-[#4E564F] mb-6 max-w-md">
                      Situated in Sri Nagar Colony near Carmel Convent, Kumbakonam — offering attentive nursing,
                      nutritious South Indian sattvic & diabetic meals, and live family updates.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setWebsitePage('admission')}
                      className="px-5 py-2.5 text-xs font-semibold bg-[var(--brand-primary)] text-white rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Apply for Admission
                    </button>
                    <button
                      onClick={() => setWebsitePage('donate')}
                      className="px-4 py-2.5 text-xs font-semibold bg-[var(--brand-accent)] text-white rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Donate Now
                    </button>
                    <button
                      onClick={() => setWebsitePage('rooms')}
                      className="px-4 py-2.5 text-xs font-medium border border-[#D1D6CE] text-[#1A1D1A] rounded-lg hover:bg-[#EEF1EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View Rooms & Tariff
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <div className="h-64 lg:h-full min-h-[240px] rounded-xl overflow-hidden border border-[#E3E6E0]">
                    <SafeImage
                      src={ASSETS.heroGarden}
                      alt="Elderly residents enjoying morning tea in the Kumbakonam Old Age Home courtyard garden"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* 4-column quantitative proof strip below hero split */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-7 pt-6 border-t border-[#E3E6E0]">
                <div>
                  <div className="text-xl font-semibold text-[#1A1D1A] tabular-nums">Reg. 29/2025</div>
                  <div className="text-xs text-[#555E57] mt-0.5">KR Memorial Trust</div>
                </div>
                <div>
                  <div className="text-xl font-semibold text-[#1A1D1A] tabular-nums">24 / 7</div>
                  <div className="text-xs text-[#555E57] mt-0.5">On-site nursing & SOS</div>
                </div>
                <div>
                  <div className="text-xl font-semibold text-[#1A1D1A] tabular-nums">3× Weekly</div>
                  <div className="text-xs text-[#555E57] mt-0.5">Geriatric physician rounds</div>
                </div>
                <div>
                  <div className="text-xl font-semibold text-[#1A1D1A] tabular-nums">80G Certified</div>
                  <div className="text-xs text-[#555E57] mt-0.5">Tax-exempt donations</div>
                </div>
              </div>
            </section>

            {/* Facilities Highlight */}
            <section className="px-6 py-8 border-b border-[#E3E6E0]">
              <div className="flex items-end justify-between mb-5">
                <div>
                  <h2
                    className="text-xl font-semibold text-[#1A1D1A]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Daily Care & Living Standards
                  </h2>
                  <p className="text-xs text-[#555E57] mt-1">
                    அன்பும் அரவணைப்பும் நிறைந்த புதிய இல்லம் — Kumbakonam, Tamil Nadu
                  </p>
                </div>
                <button
                  onClick={() => setWebsitePage('facilities')}
                  className="text-xs font-medium text-[#1E3B2F] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  All facilities
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-[var(--brand-soft)] rounded-xl border border-[#D1E7DD]">
                  <Stethoscope className="w-5 h-5 text-[var(--brand-primary)] mb-2.5" />
                  <h3 className="text-sm font-semibold text-[#1A1D1A] mb-1">24x7 Nursing & Vitals</h3>
                  <p className="text-xs text-[#4E564F] leading-relaxed">
                    Scheduled medicine administration, daily BP/sugar logs, and instant room SOS response.
                  </p>
                </div>
                <div className="p-4 bg-[var(--brand-accent-soft)] rounded-xl border border-[#FED7AA]">
                  <Utensils className="w-5 h-5 text-[var(--brand-accent)] mb-2.5" />
                  <h3 className="text-sm font-semibold text-[#1A1D1A] mb-1">South Indian Sattvic Meals</h3>
                  <p className="text-xs text-[#4E564F] leading-relaxed">
                    Fresh home-style Idli, Pongal, Sambar, Ragi & millet diabetic meals prepared daily.
                  </p>
                </div>
                <div className="p-4 bg-[#F0F9FF] rounded-xl border border-[#BAE6FD]">
                  <Sun className="w-5 h-5 text-[#0369A1] mb-2.5" />
                  <h3 className="text-sm font-semibold text-[#1A1D1A] mb-1">Thevaram, Yoga & Events</h3>
                  <p className="text-xs text-[#4E564F] leading-relaxed">
                    Morning pranayama in Sri Nagar Colony courtyard, evening bhajans, and group celebrations.
                  </p>
                </div>
              </div>
            </section>

            {/* Family Testimonials & Donate CTA */}
            <section className="px-6 py-8 grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-7 bg-white p-5 rounded-xl border border-[#E3E6E0]">
                <p className="text-xs font-medium text-[#555E57] mb-2">Family Perspective</p>
                <blockquote className="text-sm text-[#1A1D1A] leading-relaxed mb-3">
                  "Moving my father into Room 104 at KR Memorial Trust in Kumbakonam gave us total peace of mind.
                  Seeing Nurse Anjali log his morning glucose and breakfast on the Family App from Chennai keeps us connected every day."
                </blockquote>
                <div className="text-xs text-[#555E57]">
                  Meera Natarajan · Daughter of Arjun Natarajan (Room 104)
                </div>
              </div>
              <div className="md:col-span-5 bg-[var(--brand-primary)] text-white p-5 rounded-xl flex flex-col justify-between">
                <div>
                  <h3
                    className="text-lg font-semibold mb-1.5"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Sponsor an Elder's Care
                  </h3>
                  <p className="text-xs text-white/85 leading-relaxed mb-4">
                    Your contribution funds daily nutrition, essential medicines, and subsidized rooms in Kumbakonam.
                  </p>
                </div>
                <button
                  onClick={() => setWebsitePage('donate')}
                  className="w-full py-2.5 text-xs font-semibold bg-[var(--brand-accent)] text-white rounded-lg hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Donate with 80G Receipt
                </button>
              </div>
            </section>
          </div>
        )}

        {websitePage === 'about' && (
          <div className="px-6 py-8 max-w-4xl space-y-6">
            <div className="flex items-center gap-4">
              <img
                src={ASSETS.brandLogo}
                alt="KR Memorial Trust"
                referrerPolicy="no-referrer"
                className="w-24 h-24 object-contain rounded-2xl bg-white border border-[#E3E6E0] p-1.5 shrink-0"
              />
              <div>
                <h1
                  className="text-2xl font-semibold text-[#1A1D1A] mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {TRUST_INFO.trustName}
                </h1>
                <p className="text-xs text-[#1E3B2F] font-medium">{TRUST_INFO.tamilName}</p>
                <p className="text-xs text-[#555E57] mt-0.5">
                  {TRUST_INFO.regNo} · Kumbakonam, Tamil Nadu · Helpline {TRUST_INFO.phone}
                </p>
              </div>
            </div>

            {/* Real Inauguration / Trust Banner Photo */}
            <div className="bg-white rounded-xl border border-[#E3E6E0] overflow-hidden">
              <div className="h-64 overflow-hidden border-b border-[#E3E6E0]">
                <SafeImage
                  src={ASSETS.trustBanner}
                  alt="KR Memorial Trust Old Age Home Inauguration Banner, Kumbakonam"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 text-xs text-[#4E564F]">
                Official Trust Inauguration Banner · 134/2, Plot No: D73, 3rd Cross Street, Sri Nagar Colony (Landmark: Carmel Convent), Kumbakonam.
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 bg-white rounded-xl border border-[#E3E6E0]">
                <h2 className="text-sm font-semibold text-[#1A1D1A] mb-2">Our Mission & Care Pillars</h2>
                <p className="text-xs text-[#4E564F] leading-relaxed">
                  Delivering loving care, nutritious Tamil Nadu home-style meals, continuous medical supervision, clean accommodation,
                  group recreation, and a safe residential sanctuary for elders.
                </p>
              </div>
              <div className="p-5 bg-white rounded-xl border border-[#E3E6E0]">
                <h2 className="text-sm font-semibold text-[#1A1D1A] mb-2">Founders & Trustees</h2>
                <div className="space-y-2 text-xs">
                  {TRUST_INFO.founders.map((f) => (
                    <div key={f.name}>
                      <div className="font-semibold text-[#1A1D1A]">{f.name}</div>
                      <div className="text-[#555E57]">{f.role}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {websitePage === 'facilities' && (
          <div className="px-6 py-8">
            <h1
              className="text-2xl font-semibold text-[#1A1D1A] mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Campus Facilities & Today's Dining Menu
            </h1>
            <p className="text-xs text-[#555E57] mb-6">
              All amenities at our Kumbakonam campus are included in the monthly residential care plan.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
              {[
                { icon: Stethoscope, title: '24x7 Nurse Care', desc: 'Round-the-clock nursing desk & emergency call cords' },
                { icon: ShieldCheck, title: 'Doctor Visits', desc: 'Geriatric physician & physiotherapist rounds 3x weekly' },
                { icon: Utensils, title: 'Nutritious Kitchen', desc: 'Fresh South Indian vegetarian & diabetic diets' },
                { icon: Sun, title: 'Yoga & Prayer Hall', desc: 'Daily pranayama, Thevaram, bhajans & festivals' },
                { icon: BookOpen, title: 'Library & TV Lounge', desc: 'Tamil/English dailies, large-print books, classic films' },
                { icon: Sparkles, title: 'Housekeeping', desc: 'Daily room sanitization & personal laundry service' },
                { icon: Phone, title: 'Family Voice Connect', desc: 'Direct one-tap voice calling with saved family & partner numbers' },
                { icon: CheckCircle2, title: 'Hospital Tie-Up', desc: 'Priority ambulance access to Kumbakonam Medical Center' },
              ].map((fac) => (
                <div key={fac.title} className="p-3.5 bg-white rounded-xl border border-[#E3E6E0]">
                  <fac.icon className="w-4 h-4 text-[#1E3B2F] mb-2" />
                  <div className="text-xs font-semibold text-[#1A1D1A] mb-1">{fac.title}</div>
                  <div className="text-[11px] text-[#555E57] leading-relaxed">{fac.desc}</div>
                </div>
              ))}
            </div>

            <div className="p-5 bg-white rounded-xl border border-[#E3E6E0]">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-[#1A1D1A]">Today's Kitchen Menu (Live from Kitchen Desk)</h2>
                <span className="text-[11px] text-[#555E57]">Updated by Dietitian</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-[#FAFBF9] rounded-lg border border-[#E3E6E0]">
                  <div className="font-semibold text-[#1E3B2F] mb-0.5">Breakfast (08:00 AM)</div>
                  <div className="text-[#4E564F]">{foodMenu.breakfast}</div>
                </div>
                <div className="p-3 bg-[#FAFBF9] rounded-lg border border-[#E3E6E0]">
                  <div className="font-semibold text-[#1E3B2F] mb-0.5">Lunch (12:30 PM)</div>
                  <div className="text-[#4E564F]">{foodMenu.lunch}</div>
                </div>
                <div className="p-3 bg-[#FAFBF9] rounded-lg border border-[#E3E6E0]">
                  <div className="font-semibold text-[#1E3B2F] mb-0.5">Evening Snacks (04:30 PM)</div>
                  <div className="text-[#4E564F]">{foodMenu.snacks}</div>
                </div>
                <div className="p-3 bg-[#FAFBF9] rounded-lg border border-[#E3E6E0]">
                  <div className="font-semibold text-[#1E3B2F] mb-0.5">Dinner (07:30 PM)</div>
                  <div className="text-[#4E564F]">{foodMenu.dinner}</div>
                </div>
              </div>
              <p className="text-[11px] text-[#555E57] mt-3">{foodMenu.specialDietNote}</p>
            </div>
          </div>
        )}

        {websitePage === 'rooms' && (
          <div className="px-6 py-8">
            <div className="mb-6">
              <h1
                className="text-2xl font-semibold text-[#1A1D1A]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Rooms & Monthly Care Packages
              </h1>
              <p className="text-xs text-[#555E57] mt-1">
                Live room availability synced directly with Kumbakonam campus occupancy.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {rooms.map((room) => (
                <div key={room.id} className="bg-white rounded-xl border border-[#E3E6E0] overflow-hidden flex flex-col">
                  <div className="h-44 overflow-hidden border-b border-[#E3E6E0]">
                    <SafeImage
                      src={room.imageUrl}
                      alt={`${room.type} Room ${room.roomNo}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <h3 className="text-sm font-semibold text-[#1A1D1A]">
                          Room {room.roomNo} · {room.type} ({room.ac})
                        </h3>
                        <span className="text-sm font-semibold text-[#1E3B2F] tabular-nums">
                          ₹{room.pricePerMonth.toLocaleString('en-IN')}/mo
                        </span>
                      </div>
                      <div className="text-xs text-[#555E57] mb-3">
                        {room.floor} · {room.occupied}/{room.capacity} Occupied · Status:{' '}
                        <span className={room.status === 'Vacant' ? 'text-[#16A34A] font-medium' : 'text-[#555E57]'}>
                          {room.status === 'Vacant' ? 'Available Now' : room.status}
                        </span>
                      </div>
                      <div className="text-xs text-[#4E564F] mb-4">
                        {room.features.join(' · ')}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setAdmRoom(`${room.type} (${room.ac})`);
                        setWebsitePage('admission');
                      }}
                      className="w-full py-2 text-xs font-medium border border-[#1E3B2F] text-[#1E3B2F] rounded-lg hover:bg-[#1E3B2F] hover:text-white transition-colors cursor-pointer"
                    >
                      Inquire for Room {room.roomNo}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {websitePage === 'gallery' && (
          <div className="px-6 py-8">
            <h1
              className="text-2xl font-semibold text-[#1A1D1A] mb-1.5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Campus Life & Inauguration Gallery
            </h1>
            <p className="text-xs text-[#555E57] mb-6">
              Moments from KR Memorial Trust, Sri Nagar Colony, Kumbakonam.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  src: ASSETS.trustBanner,
                  title: 'KR Memorial Trust Inauguration Ceremony',
                  caption: 'Founders K. Madhavan & M. Suganthi welcoming elders in Kumbakonam.',
                },
                {
                  src: ASSETS.heroGarden,
                  title: 'Morning Tea & Courtyard Fellowship',
                  caption: 'Daily 08:30 AM herbal tea & conversation in the sunlit garden.',
                },
                {
                  src: ASSETS.roomSingle,
                  title: 'Ground Floor Single AC Suite',
                  caption: 'Ergonomic seating, natural daylight, and nurse call access.',
                },
                {
                  src: ASSETS.roomSharing,
                  title: 'Spacious Twin Sharing Rooms',
                  caption: 'Safe grab rails, walker-friendly aisles, and peaceful garden views.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-xl border border-[#E3E6E0] overflow-hidden">
                  <div className="h-52 overflow-hidden border-b border-[#E3E6E0]">
                    <SafeImage src={item.src} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <div className="text-sm font-semibold text-[#1A1D1A]">{item.title}</div>
                    <div className="text-xs text-[#555E57] mt-0.5">{item.caption}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {websitePage === 'admission' && (
          <div className="px-6 py-8 max-w-2xl">
            <h1
              className="text-2xl font-semibold text-[#1A1D1A] mb-1.5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Online Admission Application
            </h1>
            <p className="text-xs text-[#555E57] mb-6">
              Upload Aadhar Card & Recent Medical Report below. Submissions go straight to the Kumbakonam Admin Desk.
            </p>

            {admSuccess && (
              <div className="mb-6 p-4 bg-[#EEF5F0] border border-[#BFD8C7] rounded-xl flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-[#1E3B2F]">Application & Documents Received</div>
                  <p className="text-xs text-[#3C5446] mt-0.5">
                    Reference ID <span className="font-mono">{admSuccess}</span> with uploaded files is now in Admin Leads.
                  </p>
                  <button
                    onClick={() => {
                      setMonitorPlatform('admin');
                      setAdminSection('admissions');
                    }}
                    className="mt-2 text-xs font-semibold text-[#1E3B2F] underline cursor-pointer"
                  >
                    Inspect Uploaded Files in Admin Panel
                  </button>
                </div>
                <button onClick={() => setAdmSuccess(null)} className="text-[#555E57] cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {uploadError && (
              <div className="mb-4 p-3 bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#B91C1C] rounded-xl">
                {uploadError}
              </div>
            )}

            <form onSubmit={handleAdmissionSubmit} className="bg-white p-5 rounded-xl border border-[#E3E6E0] space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Elder Full Name</label>
                  <input
                    type="text"
                    required
                    value={admName}
                    onChange={(e) => setAdmName(e.target.value)}
                    placeholder="e.g. Sundaramoorthy R."
                    className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg focus:outline-none focus:border-[#1E3B2F]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Age</label>
                    <input
                      type="number"
                      min={55}
                      max={105}
                      value={admAge}
                      onChange={(e) => setAdmAge(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg focus:outline-none focus:border-[#1E3B2F] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Gender</label>
                    <select
                      value={admGender}
                      onChange={(e) => setAdmGender(e.target.value as 'Male' | 'Female')}
                      className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg bg-white focus:outline-none focus:border-[#1E3B2F]"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Room Preference</label>
                  <select
                    value={admRoom}
                    onChange={(e) => setAdmRoom(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg bg-white focus:outline-none focus:border-[#1E3B2F]"
                  >
                    <option value="Single Suite (AC)">Single Suite (AC) — ₹22,500/mo</option>
                    <option value="Twin Sharing (AC)">Twin Sharing (AC) — ₹16,000/mo</option>
                    <option value="Twin Sharing (Non-AC)">Twin Sharing (Non-AC) — ₹12,500/mo</option>
                    <option value="Triple Sharing (Non-AC)">Triple Sharing (Non-AC) — ₹10,500/mo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Family Contact Phone</label>
                  <input
                    type="tel"
                    required
                    value={admContact}
                    onChange={(e) => setAdmContact(e.target.value)}
                    placeholder="+91 73971 48100"
                    className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg focus:outline-none focus:border-[#1E3B2F]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Health Conditions & Mobility Notes</label>
                <textarea
                  rows={2}
                  value={admHealth}
                  onChange={(e) => setAdmHealth(e.target.value)}
                  placeholder="Diabetes, blood pressure, dietary requirements, mobility assistance..."
                  className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg focus:outline-none focus:border-[#1E3B2F]"
                />
              </div>

              {/* Real File Upload Logic for Aadhar Card & Recent Medical Report */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-3 bg-[#FAFBF9] border border-dashed border-[#B7C0B3] rounded-xl">
                  <div className="text-xs font-semibold text-[#1A1D1A] mb-1">Aadhar Card Upload *</div>
                  {aadharDoc ? (
                    <div className="flex items-center justify-between gap-2 bg-white p-2 rounded-lg border border-[#E3E6E0]">
                      <div className="flex items-center gap-2 min-w-0">
                        {aadharDoc.previewUrl ? (
                          <img src={aadharDoc.previewUrl} alt="Aadhar preview" className="w-8 h-8 rounded object-cover shrink-0" />
                        ) : (
                          <FileText className="w-5 h-5 text-[#1E3B2F] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium text-[#1A1D1A] truncate">{aadharDoc.name}</div>
                          <div className="text-[10px] text-[#555E57] font-mono">{aadharDoc.size}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAadharDoc(undefined)}
                        className="text-[#DC2626] p-1 cursor-pointer"
                        aria-label="Remove Aadhar file"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center py-3 cursor-pointer text-center hover:bg-[#F1F4EF] rounded-lg transition-colors">
                      <Upload className="w-4 h-4 text-[#1E3B2F] mb-1" />
                      <span className="text-[11px] font-medium text-[#1E3B2F]">Choose Aadhar (PDF / JPG / PNG)</span>
                      <input
                        type="file"
                        accept=".pdf,image/*"
                        onChange={(e) => handleFilePick(e, setAadharDoc)}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                <div className="p-3 bg-[#FAFBF9] border border-dashed border-[#B7C0B3] rounded-xl">
                  <div className="text-xs font-semibold text-[#1A1D1A] mb-1">Recent Medical Report *</div>
                  {medicalDoc ? (
                    <div className="flex items-center justify-between gap-2 bg-white p-2 rounded-lg border border-[#E3E6E0]">
                      <div className="flex items-center gap-2 min-w-0">
                        {medicalDoc.previewUrl ? (
                          <img src={medicalDoc.previewUrl} alt="Medical report preview" className="w-8 h-8 rounded object-cover shrink-0" />
                        ) : (
                          <FileText className="w-5 h-5 text-[#1E3B2F] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium text-[#1A1D1A] truncate">{medicalDoc.name}</div>
                          <div className="text-[10px] text-[#555E57] font-mono">{medicalDoc.size}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMedicalDoc(undefined)}
                        className="text-[#DC2626] p-1 cursor-pointer"
                        aria-label="Remove Medical Report"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center py-3 cursor-pointer text-center hover:bg-[#F1F4EF] rounded-lg transition-colors">
                      <Upload className="w-4 h-4 text-[#1E3B2F] mb-1" />
                      <span className="text-[11px] font-medium text-[#1E3B2F]">Choose Report (PDF / JPG / PNG)</span>
                      <input
                        type="file"
                        accept=".pdf,image/*"
                        onChange={(e) => handleFilePick(e, setMedicalDoc)}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold bg-[#1E3B2F] text-white rounded-lg hover:bg-[#152B22] transition-colors cursor-pointer"
              >
                Submit Admission & Documents
              </button>
            </form>
          </div>
        )}

        {websitePage === 'donate' && (
          <div className="px-6 py-8 max-w-3xl">
            <h1
              className="text-2xl font-semibold text-[#1A1D1A] mb-1.5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Support Senior Care (80G Tax Exempt)
            </h1>
            <p className="text-xs text-[#555E57] mb-6">
              Donations support KR Memorial Trust (Kumbakonam) and issue an instant 80G receipt.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <form onSubmit={handleDonationSubmit} className="md:col-span-7 bg-white p-5 rounded-xl border border-[#E3E6E0] space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#1A1D1A] mb-1.5">Donation Purpose</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Food Sponsorship', 'Medicine Fund', 'Room Sponsor', 'Monthly Care'] as const).map((p) => (
                      <button
                        type="button"
                        key={p}
                        onClick={() => setDonPurpose(p)}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                          donPurpose === p
                            ? 'bg-[#1E3B2F] text-white border-[#1E3B2F]'
                            : 'bg-[#FAFBF9] text-[#1A1D1A] border-[#D1D6CE] hover:bg-[#EEF1EC]'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1A1D1A] mb-1.5">Select Amount (INR)</label>
                  <div className="grid grid-cols-4 gap-2 mb-2">
                    {[2500, 5000, 11000, 25000].map((amt) => (
                      <button
                        type="button"
                        key={amt}
                        onClick={() => setDonAmount(amt)}
                        className={`py-2 text-xs font-semibold rounded-lg border tabular-nums cursor-pointer ${
                          donAmount === amt
                            ? 'bg-[#1E3B2F] text-white border-[#1E3B2F]'
                            : 'bg-white text-[#1A1D1A] border-[#D1D6CE]'
                        }`}
                      >
                        ₹{amt.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    min={100}
                    value={donAmount}
                    onChange={(e) => setDonAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg tabular-nums"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Donor Name</label>
                    <input
                      type="text"
                      required
                      value={donName}
                      onChange={(e) => setDonName(e.target.value)}
                      placeholder="Full Name for 80G"
                      className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Mobile / WhatsApp</label>
                    <input
                      type="tel"
                      value={donPhone}
                      onChange={(e) => setDonPhone(e.target.value)}
                      placeholder="+91 73971 48100"
                      className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1A1D1A] mb-1.5">Payment Method</label>
                  <div className="flex items-center gap-2">
                    {(['UPI', 'Card', 'Net Banking'] as const).map((m) => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setDonMethod(m)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                          donMethod === m
                            ? 'bg-[#EEF5F0] text-[#1E3B2F] border-[#1E3B2F]'
                            : 'bg-white text-[#555E57] border-[#D1D6CE]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 text-xs font-semibold bg-[#1E3B2F] text-white rounded-lg hover:bg-[#152B22] transition-colors cursor-pointer"
                >
                  Complete Donation · ₹{donAmount.toLocaleString('en-IN')}
                </button>
              </form>

              <div className="md:col-span-5">
                {donReceipt ? (
                  <div className="bg-white p-5 rounded-xl border border-[#1E3B2F]">
                    <div className="flex items-center justify-between border-b border-[#E3E6E0] pb-3 mb-3">
                      <div>
                        <div className="text-xs font-semibold text-[#1E3B2F]">80G Tax Exemption Receipt</div>
                        <div className="text-[11px] font-mono text-[#555E57]">{donReceipt.receiptNo}</div>
                      </div>
                      <FileText className="w-5 h-5 text-[#1E3B2F]" />
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#555E57]">Donor</span>
                        <span className="font-medium text-[#1A1D1A]">{donReceipt.donorName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#555E57]">Purpose</span>
                        <span className="font-medium text-[#1A1D1A]">{donReceipt.purpose}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#555E57]">Amount</span>
                        <span className="font-semibold text-[#1E3B2F] tabular-nums">
                          ₹{donReceipt.amount.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#555E57]">Mode</span>
                        <span className="text-[#1A1D1A]">{donReceipt.paymentMethod}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setMonitorPlatform('admin');
                        setAdminSection('donations');
                      }}
                      className="mt-4 w-full py-2 text-xs font-medium bg-[#EEF5F0] text-[#1E3B2F] rounded-lg hover:bg-[#DFECE4] cursor-pointer"
                    >
                      Verify in Admin Donation Ledger
                    </button>
                  </div>
                ) : (
                  <div className="bg-white p-5 rounded-xl border border-[#E3E6E0] text-xs text-[#555E57] leading-relaxed">
                    <div className="font-semibold text-[#1A1D1A] mb-2">Instant 80G Certification</div>
                    <p className="mb-3">
                      Every contribution generates an official KR Memorial Trust 80G tax-exemption receipt and updates our monthly ledger.
                    </p>
                    <p className="text-[11px] font-mono text-[#555E57]">
                      {TRUST_INFO.regNo} · Kumbakonam, TN
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {websitePage === 'news' && (
          <div className="px-6 py-8 max-w-4xl">
            <h1
              className="text-2xl font-semibold text-[#1A1D1A] mb-1.5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Campus News, Health Tips & Announcements
            </h1>
            <p className="text-xs text-[#555E57] mb-6">
              Latest updates from KR Memorial Trust, Kumbakonam.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {newsItems.map((post) => (
                <article key={post.id} className="bg-white p-5 rounded-xl border border-[#E3E6E0]">
                  <div className="flex items-center gap-2 text-[11px] text-[#555E57] mb-1.5">
                    <Newspaper className="w-3.5 h-3.5 text-[#1E3B2F]" />
                    <span>{post.category}</span>
                    <span>·</span>
                    <span>{post.date}</span>
                  </div>
                  <h2 className="text-sm font-semibold text-[#1A1D1A] mb-1.5">{post.title}</h2>
                  <p className="text-xs text-[#4E564F] leading-relaxed">{post.summary}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {websitePage === 'contact' && (
          <div className="px-6 py-8 max-w-4xl">
            <h1
              className="text-2xl font-semibold text-[#1A1D1A] mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Visit or Contact Our Kumbakonam Campus
            </h1>
            <p className="text-xs text-[#555E57] mb-6">
              Family visits welcome daily between 09:30 AM and 07:00 PM · {TRUST_INFO.regNo}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-[#E3E6E0] space-y-2.5 text-xs">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#1E3B2F] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#1A1D1A]">KR Memorial Trust</div>
                      <div className="text-[#555E57] mt-0.5 leading-relaxed">{TRUST_INFO.address}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#1E3B2F] shrink-0" />
                    <span className="tabular-nums font-medium">{TRUST_INFO.phone} (Call & WhatsApp)</span>
                  </div>
                </div>
                <div className="bg-[#E8ECE6] p-4 rounded-xl border border-[#D1D6CE] h-40 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#1E3B2F]">Kumbakonam, Tamil Nadu Map</div>
                    <div className="text-[11px] text-[#4E564F] mt-1">Landmark: Carmel Convent, Sri Nagar Colony</div>
                  </div>
                  <div className="text-[11px] font-mono text-[#4E564F]">
                    10.9602° N, 79.3845° E · Thanjavur District
                  </div>
                </div>
              </div>

              <form onSubmit={handleContactSubmit} className="bg-white p-5 rounded-xl border border-[#E3E6E0] space-y-3">
                <div className="text-sm font-semibold text-[#1A1D1A]">Send Enquiry</div>
                {contactSuccess && (
                  <div className="p-2.5 bg-[#EEF5F0] text-[#1E3B2F] text-xs rounded-lg">
                    Enquiry logged in Admin Leads. Our Kumbakonam team will call you shortly.
                  </div>
                )}
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
                />
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="Phone / WhatsApp Number"
                  className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
                />
                <textarea
                  rows={3}
                  value={contactNote}
                  onChange={(e) => setContactNote(e.target.value)}
                  placeholder="How can we assist your family?"
                  className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 text-xs font-semibold bg-[#1E3B2F] text-white rounded-lg hover:bg-[#152B22] cursor-pointer"
                >
                  Request Callback
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Family Login / Register Modal */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <form
            onSubmit={handleFamilyPortalLogin}
            className="bg-white w-full max-w-sm rounded-2xl border border-[#E3E6E0] p-5 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={ASSETS.brandLogo}
                  alt="KR Memorial Trust"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 object-contain rounded-lg border border-[#E3E6E0]"
                />
                <div>
                  <div className="text-sm font-semibold text-[#1A1D1A]">Family Member Login</div>
                  <div className="text-[11px] text-[#555E57]">Mobile OTP Verification</div>
                </div>
              </div>
              <button type="button" onClick={() => setLoginModalOpen(false)} className="cursor-pointer">
                <X className="w-4 h-4 text-[#555E57]" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Registered Mobile Number</label>
              <input
                type="tel"
                required
                value={loginPhone}
                onChange={(e) => setLoginPhone(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg font-mono"
              />
            </div>
            {otpSent && (
              <div>
                <label className="block text-xs font-medium text-[#1A1D1A] mb-1">Enter 4-Digit OTP (Demo: 4829)</label>
                <input
                  type="text"
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#D1D6CE] rounded-lg font-mono tracking-widest"
                />
              </div>
            )}
            <button
              type="submit"
              className="w-full py-2.5 text-xs font-semibold bg-[#1E3B2F] text-white rounded-lg hover:bg-[#152B22] cursor-pointer"
            >
              {otpSent ? 'Verify & Open Family App' : 'Send Mobile OTP'}
            </button>
          </form>
        </div>
      )}

      {/* WhatsApp Floating Enquiry Drawer */}
      <div className="sticky bottom-4 self-end mr-4 mb-2 z-20 flex flex-col items-end">
        {whatsappOpen && (
          <form
            onSubmit={handleWhatsappSubmit}
            className="mb-2 w-72 bg-white rounded-xl border border-[#D1D6CE] shadow-lg p-4 space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#1E3B2F]">WhatsApp Care Desk ({TRUST_INFO.phone})</span>
              <button type="button" onClick={() => setWhatsappOpen(false)} className="text-[#555E57] cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            {waSent ? (
              <div className="text-xs text-[#1E3B2F] bg-[#EEF5F0] p-2.5 rounded-lg">
                Message sent to Kumbakonam Admin Leads!
              </div>
            ) : (
              <>
                <input
                  type="text"
                  required
                  value={waName}
                  onChange={(e) => setWaName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md"
                />
                <input
                  type="tel"
                  required
                  value={waPhone}
                  onChange={(e) => setWaPhone(e.target.value)}
                  placeholder="WhatsApp Number"
                  className="w-full px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md"
                />
                <textarea
                  rows={2}
                  value={waMsg}
                  onChange={(e) => setWaMsg(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs border border-[#D1D6CE] rounded-md"
                />
                <button
                  type="submit"
                  className="w-full py-2 text-xs font-semibold bg-[#16A34A] text-white rounded-md hover:bg-[#15803D] cursor-pointer"
                >
                  Send to Care Desk
                </button>
              </>
            )}
          </form>
        )}
        <button
          onClick={() => setWhatsappOpen(!whatsappOpen)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#16A34A] text-white text-xs font-medium shadow-md hover:bg-[#15803D] transition-colors cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp · {TRUST_INFO.phone}</span>
        </button>
      </div>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E3E6E0] px-6 py-4 bg-white text-[11px] text-[#555E57] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <img
            src={ASSETS.brandLogo}
            alt="KR Memorial Trust Logo"
            referrerPolicy="no-referrer"
            className="h-9 w-9 object-contain rounded bg-white border border-[#E3E6E0] p-0.5"
          />
          <span>© 2026 KR Memorial Trust ({TRUST_INFO.regNo}) · Kumbakonam, Tamil Nadu</span>
        </div>
        <span>24x7 Care Helpline: {TRUST_INFO.phone}</span>
      </footer>
    </div>
  );
};
