import { motion } from 'motion/react';
import { services } from '../../data/services';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[var(--color-theme-bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl font-bold text-brand-gold mb-4"
          >
            خدماتنا الراقية
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-brand-gold mx-auto mb-6 opacity-30"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[var(--color-theme-text-muted)] max-w-2xl mx-auto text-sm md:text-base font-light"
          >
            نحرص في فندق الأفق الملكي على تقديم خدمات استثنائية تلبي تطلعات ضيوفنا الكرام على مدار الساعة.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 group border border-[var(--color-theme-border)] hover:border-brand-gold/50 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-[var(--color-theme-border)] text-brand-gold group-hover:bg-brand-gold group-hover:text-black rounded-full flex items-center justify-center mb-6 transition-all duration-500">
                  <Icon className="w-7 h-7 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="font-serif text-lg text-[var(--color-theme-text)] mb-3">{service.title}</h3>
                <p className="text-[var(--color-theme-text-muted)] font-light text-xs leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
