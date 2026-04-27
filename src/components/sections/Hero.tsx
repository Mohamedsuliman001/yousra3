import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542314831-c6a4d2748610?q=80&w=2000&auto=format&fit=crop")' }}
        role="img"
        aria-label="صورة فندق فخم"
      />
      <div className="absolute inset-0 hero-overlay z-10" />

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-16">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-brand-gold text-xs sm:text-sm font-semibold mb-3 block tracking-[0.2em] uppercase">مرحباً بكم في ملاذ الفخامة</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-[var(--color-theme-text)] mb-6 leading-tight">
            فندق الأفق الملكي
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-theme-text-muted)] mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            تجربة إقامة فاخرة تجمع بين الراحة، الأناقة، والخدمات الراقية بأحدث تقنيات الضيافة.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#rooms" 
              className="w-full sm:w-auto bg-transparent border border-brand-gold text-brand-gold hover:bg-brand-gold/10 px-8 py-3 rounded-full transition-all duration-300 font-bold uppercase tracking-wider text-xs"
            >
              استكشف الغرف
            </a>
            <a 
              href="#contact" 
              className="w-full sm:w-auto gold-gradient text-black px-8 py-3 rounded-full transition-all duration-300 font-bold uppercase tracking-wider text-xs hover:brightness-110 shadow-lg hover:shadow-xl"
            >
              احجز الآن
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator below */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-brand-gold to-transparent mx-auto" />
      </motion.div>
    </section>
  );
}
