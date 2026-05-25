import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { contactPlaceholders, countryOptions, faqItems, pageMeta } from '../data/siteContent';
import usePageMeta from '../utils/usePageMeta';

const initialContactForm = {
  fullName: '',
  phoneNumber: '',
  emailAddress: '',
  preferredCountry: '',
  highestQualification: '',
  message: '',
};

export default function Contact({ onOpenPopup }) {
  usePageMeta(pageMeta.contact.title, pageMeta.contact.description);

  const [formData, setFormData] = useState(initialContactForm);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <>
      <section className="bg-brand-mist/60 bg-hero-glow py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-label">Contact Us</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold text-brand-navy sm:text-6xl">Let's Plan Your Study Abroad Journey</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-slate">
            Connect with SA Uniway for expert guidance on country selection, university admission, and visa documentation support.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="space-y-6">
          {[
            { icon: Phone, label: 'Phone', value: contactPlaceholders.phone },
            { icon: Mail, label: 'Email', value: contactPlaceholders.email },
            { icon: MapPin, label: 'Address', value: contactPlaceholders.address },
            { icon: MessageCircle, label: 'WhatsApp', value: contactPlaceholders.whatsapp },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="card flex items-start gap-4">
              <div className="rounded-2xl bg-brand-gold/10 p-4 text-brand-navy">
                <Icon size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">{label}</p>
                <p className="mt-2 text-base leading-7 text-brand-slate">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-brand-navy/8 bg-white p-6 shadow-soft sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="form-field">
              <span>Full Name</span>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Enter your full name" />
            </label>
            <label className="form-field">
              <span>Phone Number</span>
              <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Enter your phone number" />
            </label>
            <label className="form-field">
              <span>Email Address</span>
              <input type="email" name="emailAddress" value={formData.emailAddress} onChange={handleChange} placeholder="Enter your email address" />
            </label>
            <label className="form-field">
              <span>Preferred Country</span>
              <select name="preferredCountry" value={formData.preferredCountry} onChange={handleChange}>
                <option value="">Select preferred country</option>
                {countryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field sm:col-span-2">
              <span>Highest Qualification</span>
              <input
                type="text"
                name="highestQualification"
                value={formData.highestQualification}
                onChange={handleChange}
                placeholder="Enter your highest qualification"
              />
            </label>
            <label className="form-field sm:col-span-2">
              <span>Message</span>
              <textarea
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us what kind of guidance you need"
              />
            </label>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button type="submit" className="btn-primary">
              Submit Enquiry
            </button>
            <button type="button" className="btn-outline" onClick={() => onOpenPopup()}>
              Open Quick Popup
            </button>
          </div>
          {isSubmitted ? (
            <p className="mt-5 text-sm font-medium text-brand-navy">
              Thank you. Your contact enquiry has been captured in the page form.
            </p>
          ) : null}
        </motion.form>
      </section>

      <section className="bg-brand-mist/70 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div className="rounded-[2rem] border border-dashed border-brand-navy/20 bg-white p-10 shadow-soft">
            <p className="section-label">Office Location</p>
            <h2 className="mt-4 text-3xl font-semibold text-brand-navy">Google Map Embed Here</h2>
            <p className="mt-4 max-w-lg text-base leading-8 text-brand-slate">
              Replace this block with your official map embed once office details are finalized.
            </p>
          </div>
          <div className="rounded-[2rem] border border-brand-navy/8 bg-white p-8 shadow-soft">
            <p className="section-label">Frequently Asked Questions</p>
            <div className="mt-6 space-y-5">
              {faqItems.map((item) => (
                <div key={item.question} className="rounded-[1.5rem] bg-brand-mist/55 p-5">
                  <h3 className="text-lg font-semibold text-brand-navy">{item.question}</h3>
                  <p className="mt-3 text-sm leading-7 text-brand-slate">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
