import React from 'react';
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { getDefaultWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { SERVICES } from '../data/studioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectService: (serviceTitle: string) => void;
}

const QUICK_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About Studio', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Before & After Gallery', id: 'gallery' },
  { label: 'Packages', id: 'packages' },
  { label: 'Book Appointment', id: 'booking' },
  { label: 'Contact', id: 'contact' },
];

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectService,
}) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#08090B] border-t border-[#C8A96A]/25 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-2xl font-semibold tracking-[0.12em] text-white hover:text-[#C8A96A] transition-colors"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-3 text-xs tracking-[0.22em] text-[#C8A96A] font-medium">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-5 text-sm text-[#BFC3C9] leading-relaxed max-w-sm">
              Luxury automotive detailing, ceramic surface armor, self-healing PPF,
              and paint correction studio in Lahore, Pakistan.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={getDefaultWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Concierge"
                className="w-10 h-10 rounded-sm border border-white/15 bg-[#151515] flex items-center justify-center text-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#08090B] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile Placeholder"
                className="w-10 h-10 rounded-sm border border-white/15 bg-[#151515] flex items-center justify-center text-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#08090B] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs tracking-[0.2em] text-[#C8A96A] font-semibold mb-4">
              QUICK LINKS
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-sm text-[#BFC3C9] hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs tracking-[0.2em] text-[#C8A96A] font-semibold mb-4">
              SERVICES
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-sm text-[#BFC3C9] hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-xs tracking-[0.2em] text-[#C8A96A] font-semibold mb-4">
              CONTACT
            </h3>
            <ul className="space-y-3.5 text-sm text-[#BFC3C9]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C8A96A] shrink-0" />
                <span className="font-mono-tabular">{SITE_CONFIG.displayPhone}</span>
              </li>
              <li className="pt-2">
                <a
                  href={getDefaultWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C8A96A] hover:text-[#DFC58E] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>MESSAGE ON WHATSAPP</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#BFC3C9]/70">
          <p>
            © {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p>Lahore, Pakistan · Presentation Demo Build</p>
        </div>
      </div>
    </footer>
  );
};
