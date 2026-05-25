import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTASection({
  eyebrow,
  title,
  description,
  buttonText = 'Contact SA Uniway',
  onOpenPopup,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-[2rem] bg-navy-fade px-6 py-12 shadow-lift sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-14">
        <div className="max-w-2xl">
          <p className="section-label text-brand-goldSoft">{eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/80">{description}</p>
        </div>

        <button
          type="button"
          className="btn-secondary mt-8 inline-flex items-center gap-2 lg:mt-0"
          onClick={() => onOpenPopup()}
        >
          {buttonText}
          <ArrowRight size={18} />
        </button>
      </div>
    </motion.section>
  );
}
