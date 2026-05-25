import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import logo from '../../sa-uniway-logo.jpeg';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Global Reach', path: '/global-reach' },
  { label: 'Contact Us', path: '/contact' },
];

const serviceLinks = [
  'University Selection',
  'Course Guidance',
  'Visa Documentation',
  'Pre-Departure Support',
];

export default function Footer() {
  return (
    <footer className="bg-brand-navyDark text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr] lg:px-8">
        <div>
          <img
            src={logo}
            alt="SA Uniway Study Abroad logo"
            className="mb-5 h-16 w-auto rounded-xl bg-white/5 p-1"
          />
          <p className="max-w-sm text-sm leading-7 text-white/72">
            SA Uniway supports students and families with thoughtful study abroad planning, university
            shortlisting, application assistance, and visa documentation guidance.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/72">
            {quickLinks.map((item) => (
              <Link key={item.path} to={item.path} className="transition hover:text-brand-goldSoft">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Services</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/72">
            {serviceLinks.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Contact</h3>
          <div className="mt-5 space-y-4 text-sm text-white/72">
            <p className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-brand-goldSoft" />
              <span>[ADD PHONE NUMBER HERE]</span>
            </p>
            <p className="flex items-start gap-3">
              <Send className="mt-0.5 h-4 w-4 text-brand-goldSoft" />
              <span>[ADD WHATSAPP NUMBER HERE]</span>
            </p>
            <p className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-brand-goldSoft" />
              <span>[ADD EMAIL HERE]</span>
            </p>
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-brand-goldSoft" />
              <span>[ADD OFFICE ADDRESS HERE]</span>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm text-white/60 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 SA Uniway Study Abroad. All rights reserved.</p>
          <p>Instagram Placeholder | Facebook Placeholder | LinkedIn Placeholder</p>
        </div>
      </div>
    </footer>
  );
}
