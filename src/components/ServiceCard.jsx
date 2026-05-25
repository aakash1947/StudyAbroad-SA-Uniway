import { motion } from 'framer-motion';

export default function ServiceCard({ icon: Icon, title, description }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="card group h-full"
    >
      <div className="mb-5 inline-flex rounded-2xl bg-brand-gold/10 p-4 text-brand-navy transition group-hover:bg-brand-navy group-hover:text-brand-goldSoft">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-semibold text-brand-ink">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-brand-slate">{description}</p>
    </motion.article>
  );
}
