import { useState } from 'react';
import { rooms, Room } from '../../data/rooms';
import RoomCard from '../ui/RoomCard';
import RoomModal from '../ui/RoomModal';
import { motion } from 'motion/react';

export default function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  return (
    <section id="rooms" className="py-24 bg-[var(--color-theme-bg-alt)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl font-bold text-brand-gold mb-4"
          >
            غرفنا الفاخرة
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
            نقدم لكم مجموعة متنوعة من الغرف والأجنحة المصممة بعناية لتوفير أقصى درجات الراحة والتجربة الفندقية الاستثنائية.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {rooms.map((room, index) => (
            <motion.div
               key={room.id}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <RoomCard 
                room={room} 
                onClick={() => setSelectedRoom(room)} 
              />
            </motion.div>
          ))}
        </div>
      </div>

      <RoomModal 
        room={selectedRoom} 
        isOpen={selectedRoom !== null} 
        onClose={() => setSelectedRoom(null)} 
      />
    </section>
  );
}
