import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Car,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  Phone,
  User,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { PACKAGES, SERVICES } from '../data/studioData';
import { SectionHeading } from './GoldRule';
import { MagneticButton } from './MagneticButton';

interface BookingSectionProps {
  preselectedService: string;
}

interface FormState {
  name: string;
  phone: string;
  carModel: string;
  service: string;
  preferredDate: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  carModel?: string;
  service?: string;
  preferredDate?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  ...PACKAGES.map((p) => `${p.title} Package`),
];

function getDefaultDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  preselectedService,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    carModel: '',
    service: SERVICE_OPTIONS[0],
    preferredDate: getDefaultDateString(),
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedService) return;
    const match = SERVICE_OPTIONS.find(
      (opt) =>
        opt.toLowerCase() === preselectedService.toLowerCase() ||
        opt.toLowerCase().includes(preselectedService.toLowerCase())
    );
    if (match) {
      setForm((prev) => ({ ...prev, service: match }));
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.carModel.trim() || form.carModel.trim().length < 2) {
      nextErrors.carModel = 'Please enter your vehicle make and model.';
    }
    if (!form.service) {
      nextErrors.service = 'Please select a service or package.';
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const composeWhatsAppText = (data: FormState): string => {
    const lines = [
      `Hello ${SITE_CONFIG.brandName},`,
      `I would like to request a detailing appointment in Lahore:`,
      ``,
      `• Name: ${data.name.trim()}`,
      `• Phone: ${data.phone.trim()}`,
      `• Vehicle: ${data.carModel.trim()}`,
      `• Service Requested: ${data.service}`,
      `• Preferred Date: ${data.preferredDate}`,
    ];
    if (data.message.trim()) {
      lines.push(`• Notes: ${data.message.trim()}`);
    }
    lines.push(``, `Please share studio availability and pricing details.`);
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const text = composeWhatsAppText(form);
    setGeneratedMessage(text);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in restricted context; user still has WhatsApp link
    }
  };

  const whatsappUrl = generatedMessage ? buildWhatsAppUrl(generatedMessage) : '#';

  return (
    <section
      id="booking"
      className="py-24 sm:py-32 bg-[#08090B] border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Booking Narrative & Concierge Preview */}
          <div className="lg:col-span-5">
            <SectionHeading
              kicker="RESERVE YOUR BAY"
              title="YOUR CAR DESERVES THE BEST."
              subtitle="Complete your vehicle details to generate a prefilled WhatsApp booking request directly to our Lahore studio concierge."
            />

            <div className="mt-10 space-y-6 pt-8 border-t border-white/10">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#C8A96A] font-medium">
                  STEP 01 · VEHICLE & SERVICE
                </p>
                <p className="mt-1.5 text-sm text-[#BFC3C9] leading-relaxed">
                  Share your car model and preferred treatment—ceramic coating, PPF,
                  paint correction, or one of our curated packages.
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-[#C8A96A] font-medium">
                  STEP 02 · INSTANT WHATSAPP DISPATCH
                </p>
                <p className="mt-1.5 text-sm text-[#BFC3C9] leading-relaxed">
                  Submitting builds a structured WhatsApp message routed to{' '}
                  <span className="text-white font-medium">
                    {SITE_CONFIG.displayPhone}
                  </span>{' '}
                  (configurable in studio config).
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Validated Booking Form */}
          <div className="lg:col-span-7 bg-[#151515] border border-white/10 rounded-sm p-6 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs tracking-[0.14em] text-[#BFC3C9] font-medium mb-2"
                  >
                    FULL NAME *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#C8A96A]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="booking-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="e.g. Tariq Mahmood"
                      className="w-full bg-[#08090B] border border-white/15 rounded-sm pl-10 pr-4 py-3 text-sm text-white placeholder:text-[#BFC3C9]/40 focus:outline-none focus:border-[#C8A96A] transition-colors"
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-amber-400">{errors.name}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs tracking-[0.14em] text-[#BFC3C9] font-medium mb-2"
                  >
                    PHONE / WHATSAPP NUMBER *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#C8A96A]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="e.g. +92 300 1234567"
                      className="w-full bg-[#08090B] border border-white/15 rounded-sm pl-10 pr-4 py-3 text-sm text-white placeholder:text-[#BFC3C9]/40 focus:outline-none focus:border-[#C8A96A] transition-colors"
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-amber-400">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Car Model */}
                <div>
                  <label
                    htmlFor="booking-car"
                    className="block text-xs tracking-[0.14em] text-[#BFC3C9] font-medium mb-2"
                  >
                    CAR MAKE & MODEL *
                  </label>
                  <div className="relative">
                    <Car className="w-4 h-4 text-[#C8A96A]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="booking-car"
                      type="text"
                      value={form.carModel}
                      onChange={(e) => {
                        setForm({ ...form, carModel: e.target.value });
                        if (errors.carModel)
                          setErrors({ ...errors, carModel: undefined });
                      }}
                      placeholder="e.g. Porsche 911 / Mercedes S-Class"
                      className="w-full bg-[#08090B] border border-white/15 rounded-sm pl-10 pr-4 py-3 text-sm text-white placeholder:text-[#BFC3C9]/40 focus:outline-none focus:border-[#C8A96A] transition-colors"
                    />
                  </div>
                  {errors.carModel && (
                    <p className="mt-1.5 text-xs text-amber-400">
                      {errors.carModel}
                    </p>
                  )}
                </div>

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs tracking-[0.14em] text-[#BFC3C9] font-medium mb-2"
                  >
                    PREFERRED DATE *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#C8A96A]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="booking-date"
                      type="date"
                      value={form.preferredDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => {
                        setForm({ ...form, preferredDate: e.target.value });
                        if (errors.preferredDate)
                          setErrors({ ...errors, preferredDate: undefined });
                      }}
                      className="w-full bg-[#08090B] border border-white/15 rounded-sm pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-[#C8A96A] transition-colors [color-scheme:dark]"
                    />
                  </div>
                  {errors.preferredDate && (
                    <p className="mt-1.5 text-xs text-amber-400">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Select Service */}
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-xs tracking-[0.14em] text-[#BFC3C9] font-medium mb-2"
                >
                  SELECT SERVICE OR PACKAGE *
                </label>
                <select
                  id="booking-service"
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                  className="w-full bg-[#08090B] border border-white/15 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C8A96A] transition-colors"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#08090B]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Additional Message */}
              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs tracking-[0.14em] text-[#BFC3C9] font-medium mb-2"
                >
                  ADDITIONAL MESSAGE (OPTIONAL)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share paint color, swirl condition, or preferred drop-off time..."
                  className="w-full bg-[#08090B] border border-white/15 rounded-sm px-4 py-3 text-sm text-white placeholder:text-[#BFC3C9]/40 focus:outline-none focus:border-[#C8A96A] transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <MagneticButton
                  type="submit"
                  className="w-full sm:w-auto px-8 py-4 bg-[#C8A96A] text-[#08090B] hover:bg-[#DFC58E] text-xs font-semibold tracking-[0.16em] rounded-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>GENERATE WHATSAPP BOOKING</span>
                </MagneticButton>
              </div>
            </form>

            {/* Instant Prefilled WhatsApp Confirmation Panel */}
            <AnimatePresence>
              {generatedMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-8 pt-6 border-t border-[#C8A96A]/40"
                >
                  <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-[#C8A96A] font-medium mb-3">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>WHATSAPP BOOKING MESSAGE READY</span>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#BFC3C9] bg-[#08090B] border border-white/10 rounded-sm p-4 leading-relaxed">
                    {generatedMessage}
                  </pre>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#C8A96A] text-[#08090B] hover:bg-[#DFC58E] text-xs font-semibold tracking-[0.14em] rounded-sm transition-colors"
                    >
                      <span>OPEN IN WHATSAPP</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 px-4 py-3 border border-white/15 bg-[#08090B] text-white hover:border-[#C8A96A] text-xs font-medium tracking-[0.12em] rounded-sm transition-colors cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5 text-[#C8A96A]" />
                      <span>{copied ? 'COPIED' : 'COPY MESSAGE'}</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
