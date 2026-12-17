import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Send,
} from 'lucide-react';
import {
  COMPANY,
  EQUIPMENT_CATALOG,
  LIFECYCLE_SERVICES,
  TURNKEY_SUITES,
} from '../data/catalog';

interface ContactSectionProps {
  selectedTopic: string;
  onInspectImage: (src: string, alt: string, caption: string) => void;
}

const TOPIC_OPTIONS = [
  'General Equipment Inquiry',
  ...TURNKEY_SUITES.map((s) => s.title),
  ...EQUIPMENT_CATALOG.map((e) => e.name),
  ...LIFECYCLE_SERVICES.map((l) => l.title),
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedTopic,
  onInspectImage,
}) => {
  const [hospitalName, setHospitalName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Equipment Inquiry');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [qrError, setQrError] = useState(false);

  useEffect(() => {
    if (selectedTopic) {
      setTopic(selectedTopic);
      setSubmitted(false);
    }
  }, [selectedTopic]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions restricted
    }
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!hospitalName.trim()) {
      nextErrors.hospitalName = 'Please enter hospital or clinic name.';
    }
    if (!contactName.trim()) {
      nextErrors.contactName = 'Please enter your name.';
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!cleanPhone || !/^\+?\d{7,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 7 to 15 digit phone number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildSummaryText = () => {
    return [
      `Inquiry for Planet VT Biomedical Equipment Services`,
      `Facility: ${hospitalName}`,
      `Contact: ${contactName}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Interest: ${topic}`,
      notes ? `Details: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const whatsappDirectHref = `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(
    buildSummaryText()
  )}`;
  const mailtoDirectHref = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Equipment Inquiry: ${topic} — ${hospitalName || 'New Request'}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  return (
    <section id="contact" className="py-16 lg:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-semibold text-emerald-700 mb-1.5">
            Direct Contact & Quote
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight [text-wrap:balance]">
            Reach Our Dhangadhi Engineering Desk
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl">
            Call, WhatsApp, email, or scan our Google Maps location to connect directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Channels + Google Maps QR */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              {/* Phone / WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-emerald-700" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">
                    Phone & WhatsApp Hotline
                  </p>
                  <a
                    href={COMPANY.phoneTel}
                    className="font-mono text-lg font-bold text-slate-950 hover:text-blue-900 transition-colors tabular-nums block mt-0.5"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                  <a
                    href={COMPANY.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-semibold text-emerald-700 hover:text-emerald-800 mt-1 underline underline-offset-2"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-100" />

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-blue-900" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-500">Official Email</p>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-base font-semibold text-slate-950 hover:text-blue-900 transition-colors break-all block mt-0.5"
                  >
                    {COMPANY.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-900 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span className="text-emerald-700">Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy email address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-100" />

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-slate-700" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Headquarters</p>
                  <p className="text-base font-semibold text-slate-950 mt-0.5">
                    {COMPANY.location}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Sudurpashchim Province · Service Coverage Across Nepal
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps QR Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-5">
              <div className="w-28 h-28 bg-slate-50 border border-slate-200 rounded-lg overflow-hidden shrink-0 flex items-center justify-center">
                {!qrError ? (
                  <img
                    src={COMPANY.assets.locationQr}
                    alt="Google Maps QR Code for Planet VT Biomedical Equipment Services, Dhangadhi, Kailali"
                    referrerPolicy="no-referrer"
                    onError={() => setQrError(true)}
                    onClick={() =>
                      onInspectImage(
                        COMPANY.assets.locationQr,
                        'Planet VT Google Maps Location QR Code',
                        'Scan to navigate to Planet VT in Dhangadhi, Kailali'
                      )
                    }
                    className="w-full h-full object-cover cursor-zoom-in"
                  />
                ) : (
                  <MapPin className="w-8 h-8 text-blue-900" />
                )}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-sm font-bold text-slate-950">
                  Scan for Google Maps Directions
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-snug">
                  Point your phone camera to open direct navigation to our Dhangadhi facility.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onInspectImage(
                      COMPANY.assets.locationQr,
                      'Planet VT Google Maps Location QR Code',
                      'Scan to navigate to Planet VT in Dhangadhi, Kailali'
                    )
                  }
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900 hover:text-emerald-700 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Enlarge QR Code</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Quick Quote Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="h-full flex flex-col justify-center py-6 space-y-5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    Inquiry Prepared for {hospitalName}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5">
                    Send your details directly via WhatsApp or Email for immediate response from our team.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs sm:text-sm text-slate-700 whitespace-pre-line font-mono">
                  {buildSummaryText()}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappDirectHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoDirectHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    Request Equipment or Service Quote
                  </h3>
                  <span className="text-xs text-slate-500">Fast Response</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="hospitalName"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Hospital / Clinic Name *
                    </label>
                    <input
                      id="hospitalName"
                      type="text"
                      value={hospitalName}
                      onChange={(e) => setHospitalName(e.target.value)}
                      placeholder="e.g. Seti Provincial Hospital"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900/20 ${
                        errors.hospitalName ? 'border-red-500' : 'border-slate-300 focus:border-blue-900'
                      }`}
                    />
                    {errors.hospitalName && (
                      <p className="text-xs text-red-600 mt-1">{errors.hospitalName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contactName"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Contact Person *
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Dr. / Procurement Officer"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900/20 ${
                        errors.contactName ? 'border-red-500' : 'border-slate-300 focus:border-blue-900'
                      }`}
                    />
                    {errors.contactName && (
                      <p className="text-xs text-red-600 mt-1">{errors.contactName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+977 98XXXXXXXX"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-blue-900/20 ${
                        errors.phone ? 'border-red-500' : 'border-slate-300 focus:border-blue-900'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@hospital.com"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900/20 ${
                        errors.email ? 'border-red-500' : 'border-slate-300 focus:border-blue-900'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="topic"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Equipment or Service Category
                  </label>
                  <select
                    id="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20"
                  >
                    {TOPIC_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Brief Requirement
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Quantity, bed count, or AMC service requirement..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-500">
                    Direct dispatch to {COMPANY.phoneDisplay} & {COMPANY.email}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                  >
                    <span>Prepare Quote Request</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
