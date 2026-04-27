import { Star } from 'lucide-react';
import { Room } from '../../data/rooms';

interface RoomCardProps {
  room: Room;
  onClick: () => void;
}

export default function RoomCard({ room, onClick }: RoomCardProps) {
  return (
    <div 
      className="glass group cursor-pointer overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-[var(--color-theme-border)] hover:border-brand-gold transform hover:-translate-y-1 h-full flex flex-col p-4"
      onClick={onClick}
    >
      <div className="relative overflow-hidden aspect-[4/3] rounded-xl mb-4">
        <img 
          src={room.image} 
          alt={room.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 format-badge">
          {room.imageFormat}
        </span>
      </div>
      
      <div className="flex-1 flex flex-col p-2">
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-serif text-2xl text-[var(--color-theme-text)]">{room.name}</h3>
          <span className="font-serif text-lg font-bold text-brand-gold">${room.price}</span>
        </div>
        
        <p className="text-[var(--color-theme-text-muted)] text-sm mb-6 line-clamp-2 leading-relaxed h-12">
          {room.shortDescription}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex gap-2 items-center">
            <div className="px-3 py-1.5 rounded bg-[var(--color-theme-border)] text-xs text-[var(--color-theme-text-muted)] border border-[var(--color-theme-border)] italic">
              {room.audioFormat}
            </div>
            <div className="flex items-center text-brand-gold ml-2 text-sm">
               <Star className="w-4 h-4 fill-current ml-1" />
               <span className="font-bold">{room.rating}</span>
            </div>
          </div>
          <button 
            className="text-sm border border-brand-gold text-brand-gold px-6 py-2 rounded-lg hover:bg-brand-gold hover:text-black transition-colors"
            aria-label={`عرض تفاصيل ${room.name}`}
          >
            التفاصيل
          </button>
        </div>
      </div>
    </div>
  );
}
