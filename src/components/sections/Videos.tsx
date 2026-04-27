import { motion } from 'motion/react';
import { MEDIA_LINKS } from '../../data/media';

export default function Videos() {
  const videosData = [
    {
      id: 'tour',
      title: 'جولة تعريفية',
      description: 'استكشف مرافق فندق الأفق الملكي من الداخل.',
      src: MEDIA_LINKS.videos.mp4,
      format: 'MP4',
      poster: 'https://images.unsplash.com/photo-1542314831-c6a4d2748610?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 'services',
      title: 'خدماتنا ومرافقنا',
      description: 'نظرة سريعة على بعض الخدمات التي ستحظى بها.',
      src: MEDIA_LINKS.videos.webm,
      format: 'WEBM',
      poster: 'https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <section id="videos" className="py-24 bg-[var(--color-theme-bg-alt)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl font-bold text-brand-gold mb-4"
          >
            نظرة عن قرب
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
            تعرف أكثر على فندقنا من خلال الفيديوهات التالية التي تبرز أهم مرافقنا.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {videosData.map((video, index) => (
             <motion.div 
               key={video.id}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: index * 0.2 }}
               className="glass p-5 rounded-3xl border border-[var(--color-theme-border)] shadow-2xl"
             >
                <div className="relative aspect-video bg-[var(--color-theme-bg)] mb-5 overflow-hidden rounded-xl border border-[var(--color-theme-border)] group">
                  {/* Note: In a real environment, capturing the right poster ensures it doesn't look empty before play */}
                  <video 
                    controls 
                    poster={video.poster}
                    className="w-full h-full object-cover"
                    preload="metadata"
                  >
                    <source src={video.src} type={`video/${video.format.toLowerCase()}`} />
                    عذراً، متصفحك لا يدعم تشغيل الفيديو.
                  </video>
                  <div className="absolute top-4 left-4 format-badge">
                    {video.format}
                  </div>
                </div>
                <div className="px-2">
                   <h3 className="font-serif text-xl text-[var(--color-theme-text)] mb-2">{video.title}</h3>
                   <p className="text-[var(--color-theme-text-muted)] text-xs font-light">{video.description}</p>
                </div>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
