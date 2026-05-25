import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronDown, X } from 'lucide-react';
import { courseOptions } from '../data/siteContent';

const studentImage =
  'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80';

const initialForm = {
  fullName: '',
  desiredCourse: '',
  email: '',
  mobile: '',
};

export default function LeadPopup({ isOpen, onClose, prefilledCourse = '' }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setFormData({
      ...initialForm,
      desiredCourse: prefilledCourse,
    });
    setErrors({});
    setIsSubmitted(false);
  }, [isOpen, prefilledCourse]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!formData.desiredCourse.trim()) {
      nextErrors.desiredCourse = 'Please select your desired course.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.mobile.trim()) {
      nextErrors.mobile = 'Please enter your mobile number.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setIsSubmitted(true);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-brand-navy/55 px-3 py-4 backdrop-blur-sm min-[800px]:px-6 min-[800px]:py-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.28 }}
            className="relative grid h-[660px] w-full max-w-[360px] overflow-hidden rounded-[1.5rem] bg-white shadow-[0_32px_80px_rgba(10,39,72,0.28)] max-h-[660px] min-[800px]:h-[600px] min-[800px]:w-[800px] min-[800px]:max-h-[650px] min-[800px]:max-w-[900px] min-[800px]:grid-cols-[320px_minmax(0,1fr)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-5 top-5 z-10 rounded-full border border-brand-navy/10 bg-white/90 p-2 text-brand-slate transition hover:text-brand-navy"
              aria-label="Close popup"
            >
              <X size={20} />
            </button>

            <div className="relative hidden h-full overflow-hidden bg-brand-mist min-[800px]:block">
              <div className="absolute -bottom-10 left-[-40px] h-32 w-32 rounded-full bg-brand-gold/90" />
              <div className="absolute right-4 top-20 h-[280px] w-[180px] rounded-[2rem] bg-gradient-to-br from-brand-navy to-[#5b3df5]" />
              <div className="absolute left-6 top-10 h-6 w-6 border-l-2 border-brand-gold" />
              <img
                src={studentImage}
                alt="Student ready for study abroad counselling"
                className="absolute bottom-0 left-0 z-[1] h-[390px] w-[250px] object-cover object-top min-[800px]:h-[430px] min-[800px]:w-[270px]"
              />
              <div className="absolute bottom-6 left-6 z-[2]">
                <p className="font-display text-2xl font-semibold text-brand-navy">SA Uniway</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-brand-gold">Study Abroad</p>
              </div>
            </div>

            <div className="flex h-full flex-col justify-center p-4 pt-14 min-[800px]:p-7 min-[800px]:pt-7">
              {!isSubmitted ? (
                <>
                  <p className="text-sm font-medium text-brand-slate min-[800px]:text-base">Before You Go!</p>
                  <h2 className="mt-1.5 max-w-md text-[1.55rem] font-semibold leading-tight text-brand-ink min-[800px]:mt-2 min-[800px]:text-[2rem]">
                    Explore Your Educational Horizons
                  </h2>
                  <p className="mt-2 max-w-md text-[13px] leading-5 text-brand-slate min-[800px]:mt-3 min-[800px]:text-[15px] min-[800px]:leading-6">
                    Unable to decide which course to choose? Let our experts help you make the right decision.
                  </p>

                  <form className="mt-4 space-y-3 min-[800px]:mt-5 min-[800px]:space-y-3.5" onSubmit={handleSubmit}>
                    <div>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Full name"
                        className="popup-input"
                      />
                      {errors.fullName ? <p className="popup-error">{errors.fullName}</p> : null}
                    </div>

                    <div className="relative">
                      <select
                        name="desiredCourse"
                        value={formData.desiredCourse}
                        onChange={handleChange}
                        className="popup-input appearance-none pr-12"
                      >
                        <option value="">Desired course</option>
                        {courseOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-slate" />
                      {errors.desiredCourse ? <p className="popup-error">{errors.desiredCourse}</p> : null}
                    </div>

                    <div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email address"
                        className="popup-input"
                      />
                      {errors.email ? <p className="popup-error">{errors.email}</p> : null}
                    </div>

                    <div>
                      <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="Mobile number"
                        className="popup-input"
                      />
                      {errors.mobile ? <p className="popup-error">{errors.mobile}</p> : null}
                    </div>

                    <div className="flex justify-end pt-1">
                      <button type="submit" className="btn-popup w-full min-[800px]:w-auto">
                        Submit
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="flex h-full flex-col items-start justify-center">
                  <div className="rounded-full bg-brand-gold/12 p-4 text-brand-navy">
                    <CheckCircle2 size={32} />
                  </div>
                  <h2 className="mt-4 text-2xl font-semibold text-brand-ink min-[800px]:text-3xl">Thank you for your enquiry</h2>
                  <p className="mt-2 max-w-md text-sm leading-6 text-brand-slate min-[800px]:mt-3 min-[800px]:text-base min-[800px]:leading-7">
                    Your details have been captured in the popup flow. You can now continue browsing or use the contact page for the next step.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button type="button" className="btn-primary" onClick={onClose}>
                      Continue Browsing
                    </button>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => {
                        setFormData(initialForm);
                        setIsSubmitted(false);
                      }}
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
