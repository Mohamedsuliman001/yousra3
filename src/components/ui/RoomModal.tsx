import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Users, Check } from 'lucide-react';
import { Room } from '../../data/rooms';

interface RoomModalProps {
  room: Room | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function RoomModal({ room, isOpen, onClose }: RoomModalProps) {
  if (!room) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[var(--color-theme-overlay)] backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative glass w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl z-10 border border-[var(--color-theme-border)]"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-brand-gold text-white hover:text-black p-2 rounded-full transition-colors border border-[var(--color-theme-border)]"
              aria-label="إغلاق النافذة"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex flex-col md:flex-row">
              {/* Image Section */}
              <div className="md:w-1/2 relative min-h-[250px] md:h-auto">
                <img 
                   src={room.image} 
                   alt={room.name} 
                   className="absolute inset-0 w-full h-full object-cover rounded-t-3xl md:rounded-r-3xl md:rounded-tl-none"
                />
                <div className="absolute top-4 left-4 format-badge">
                  {room.imageFormat}
                </div>
              </div>
              
              {/* Content Section */}
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="font-serif text-3xl text-[var(--color-theme-text)]">{room.name}</h2>
                  <div className="flex items-center text-brand-gold bg-brand-gold/10 px-3 py-1.5 rounded-full text-sm">
                     <Star className="w-3.5 h-3.5 fill-current ml-1.5" />
                     <span className="font-bold">{room.rating}</span>
                  </div>
                </div>
                
                <p className="text-[var(--color-theme-text-muted)] mb-6 leading-relaxed text-sm font-light">
                  {room.fullDescription}
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="glass p-3 rounded-xl border-[var(--color-theme-border)]">
                    <p className="text-[10px] text-[var(--color-theme-text-muted)] opacity-80 uppercase mb-1">السعة</p>
                    <div className="flex items-center text-[var(--color-theme-text)] text-sm font-medium">
                      <Users className="w-4 h-4 ml-2 text-brand-gold opacity-80" />
                      {room.capacity}
                    </div>
                  </div>
                  <div className="glass p-3 rounded-xl border-[var(--color-theme-border)]">
                    <p className="text-[10px] text-[var(--color-theme-text-muted)] opacity-80 uppercase mb-1">السعر لليلة</p>
                    <p className="font-serif text-xl font-bold text-brand-gold">${room.price}</p>
                  </div>
                </div>

                <div className="mb-6">
                   <h4 className="text-sm text-brand-gold mb-3 opacity-90 border-b border-[var(--color-theme-border)] pb-2">الخدمات المتوفرة</h4>
                   <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                     {room.features.map((feature, idx) => (
                       <li key={idx} className="flex items-center text-xs text-[var(--color-theme-text-muted)]">
                         <Check className="w-3.5 h-3.5 text-brand-gold ml-2 flex-shrink-0" />
                         {feature}
                       </li>
                     ))}
                   </ul>
                </div>

                {/* Audio Player */}
                <div className="mt-auto glass p-4 rounded-2xl border border-[var(--color-theme-border)] space-y-2">
                  <div className="flex justify-between items-center px-1 text-[var(--color-theme-text-muted)]">
                    <span className="text-[10px] uppercase opacity-70">وصف صوتي للغرفة</span>
                    <span className="format-badge px-2 !py-0.5">{room.audioFormat}</span>
                  </div>
                  <audio controls className="w-full h-8 opacity-80" controlsList="nodownload">
                    <source src={room.audio} />
                    متصفحك لا يدعم مشغل الصوت.
                  </audio>
                </div>
                
                <div className="mt-6">
                  <a 
                    href="#contact" 
                    onClick={onClose}
                    className="block w-full text-center gold-gradient text-black py-3 rounded-xl font-bold transition-transform hover:scale-[1.02] shadow-lg text-sm"
                  >
                    احجز هذا الجناح الآن
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
