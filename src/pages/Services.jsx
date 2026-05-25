import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import CTASection from '../components/CTASection';
import { detailedServices, pageMeta, studentCategories } from '../data/siteContent';
import usePageMeta from '../utils/usePageMeta';

export default function Services({ onOpenPopup }) {
  usePageMeta(pageMeta.services.title, pageMeta.services.description);

  return (
    <>
      <section className="bg-brand-mist/60 bg-hero-glow py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-label">Services / Solutions</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold text-brand-navy sm:text-6xl">
            Complete Study Abroad Services Under One Roof
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-slate">
            From choosing the right course to preparing your visa documents, SA Uniway supports every step of your overseas education journey.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-4 py-20 sm:px-6 lg:px-8">
        {detailedServices.map((service, index) => {
          const reverse = index % 2 === 1;
          const Icon = service.icon;

          return (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className={`grid items-center gap-10 rounded-[2rem] border border-brand-navy/8 bg-white p-6 shadow-soft lg:grid-cols-2 lg:p-8 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}
            >
              <div className="relative overflow-hidden rounded-[1.75rem]">
                <img src={service.image} alt={service.title} className="h-[340px] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 to-transparent" />
              </div>
              <div>
                <div className="inline-flex rounded-2xl bg-brand-gold/10 p-4 text-brand-navy">
                  <Icon size={24} />
                </div>
                <h2 className="mt-5 text-3xl font-semibold text-brand-navy">{service.title}</h2>
                <p className="mt-5 text-base leading-8 text-brand-slate">{service.description}</p>
                <button
                  type="button"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy"
                  onClick={() => onOpenPopup(service.title)}
                >
                  Speak with SA Uniway
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.article>
          );
        })}
      </section>

      <section className="bg-brand-navy py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="section-label text-brand-goldSoft">Who We Support</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Guidance for diverse student pathways and family decisions</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {studentCategories.map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 text-sm leading-7 text-white/80">
                <CheckCircle2 className="mb-4 h-5 w-5 text-brand-goldSoft" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Course Planning"
        title="Need help choosing the right country or course?"
        description="Let's shape a study plan that fits your academic profile, destination preferences, and long-term goals."
        buttonText="Book Free Counselling"
        onOpenPopup={onOpenPopup}
      />
    </>
  );
}
