import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Globe2 } from 'lucide-react';
import CTASection from '../components/CTASection';
import ServiceCard from '../components/ServiceCard';
import WhoWeAreSection from '../components/WhoWeAreSection';
import { counters, destinations, homeServices, pageMeta, whyChooseUs } from '../data/siteContent';
import usePageMeta from '../utils/usePageMeta';

const heroImage =
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80';

export default function Home({ onOpenPopup }) {
  usePageMeta(pageMeta.home.title, pageMeta.home.description);

  return (
    <>
      <section className="bg-brand-mist/50 bg-hero-glow">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="section-label">Study Abroad Experts</p>
            <h1 className="mt-5 max-w-2xl text-5xl font-semibold leading-tight text-brand-navy sm:text-6xl">
              Your Trusted Pathway to Global Education
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-brand-slate">
              SA Uniway helps students choose the right country, university, course, and visa pathway
              with expert guidance from application to arrival.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button type="button" className="btn-primary" onClick={() => onOpenPopup()}>
                Book Free Counselling
              </button>
              <Link to="/services" className="btn-outline">
                Explore Services
              </Link>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {['University Guidance', 'Visa Support', 'Application Assistance', 'Career-Focused Counselling'].map(
                (item) => (
                  <div key={item} className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-3 shadow-soft">
                    <CheckCircle2 className="h-5 w-5 text-brand-gold" />
                    <span className="text-sm font-medium text-brand-navy">{item}</span>
                  </div>
                ),
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -left-8 top-10 hidden h-24 w-24 rounded-full bg-brand-gold/20 blur-2xl lg:block" />
            <div className="absolute -right-6 bottom-12 hidden h-28 w-28 rounded-full bg-brand-navy/20 blur-2xl lg:block" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white p-3 shadow-lift">
              <div className="absolute inset-x-8 top-8 z-10 rounded-full bg-white/88 px-4 py-3 shadow-soft backdrop-blur">
                <div className="flex items-center gap-3 text-sm font-medium text-brand-navy">
                  <Globe2 className="h-5 w-5 text-brand-gold" />
                  Global counselling for future-focused students
                </div>
              </div>
              <img
                src={heroImage}
                alt="Students planning an international education journey"
                className="h-[520px] w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <WhoWeAreSection onOpenPopup={onOpenPopup} />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-[2rem] bg-brand-navy px-6 py-8 text-white shadow-lift sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
          {counters.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6"
            >
              <p className="font-display text-4xl font-semibold text-brand-goldSoft">{item.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/72">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-label">What We Offer</p>
            <h2 className="mt-3 text-3xl font-semibold text-brand-navy sm:text-4xl">Clear support across every key stage</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-brand-slate">
            The home-page structure from the wireframe focuses on fast clarity: services first, trust points
            next, and a strong global pathway story throughout.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {homeServices.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="section-label">Why Choose Us</p>
          <h2 className="mt-4 text-3xl font-semibold text-brand-navy sm:text-4xl">Premium guidance with a student-first foundation</h2>
          <p className="mt-5 max-w-lg text-base leading-8 text-brand-slate">
            The wireframe asks for credibility, simple navigation, trust signals, and a strong call to action.
            This section turns those ideas into scannable reasons to choose SA Uniway.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {whyChooseUs.map((point) => (
            <motion.div
              key={point}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card flex items-start gap-3"
            >
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-gold" />
              <span className="text-sm leading-7 text-brand-slate">{point}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-brand-mist/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label">Global Presence</p>
              <h2 className="mt-4 text-3xl font-semibold text-brand-navy sm:text-4xl">Study destinations students ask about most</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-brand-slate">
              Inspired by the world-map block in the handwritten plan, this section highlights destination-led
              decision making with elegant, image-rich cards.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {destinations.map((destination) => (
              <div key={destination.title} className="overflow-hidden rounded-[1.75rem] border border-brand-navy/8 bg-white shadow-soft">
                <div className="relative h-56 overflow-hidden">
                  <img src={destination.image} alt={destination.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/20 to-transparent" />
                  <div className="absolute bottom-5 left-5">
                    <h3 className="text-2xl font-semibold text-white">{destination.title.replace('Study in ', '')}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-7 text-brand-slate">{destination.why}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Student Success"
        title="Ready to Start Your Study Abroad Journey?"
        description="Speak with SA Uniway for clear, professional guidance on course selection, applications, and your next international step."
        onOpenPopup={onOpenPopup}
      />
    </>
  );
}
