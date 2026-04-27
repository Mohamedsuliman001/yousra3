import { motion } from 'motion/react';
import { useState } from 'react';
import { Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    roomType: 'غرفة مزدوجة',
    checkIn: '',
    checkOut: '',
    notes: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate network request
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '', email: '', phone: '', roomType: 'غرفة مزدوجة', checkIn: '', checkOut: '', notes: ''
      });
      // Reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[var(--color-theme-bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-[var(--color-theme-text)] mb-4">
              احجز إقامتك
            </h2>
            <div className="w-20 h-1 bg-brand-gold mb-6 opacity-30" />
            <p className="text-[var(--color-theme-text-muted)] mb-8 leading-relaxed font-light text-lg">
              سواء كنت تبحث عن ملاذ هادئ أو مساحة عمل فاخرة، نحن هنا لنلبي كافة احتياجاتك. املأ النموذج أدناه وسيقوم فريقنا بالتواصل معك لتأكيد الحجز.
            </p>
            
            <div className="hidden md:block w-full h-64 bg-cover bg-center rounded-2xl shadow-2xl border border-[var(--color-theme-border)]" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1551882547-ff40c0d129df?q=80&w=800&auto=format&fit=crop")' }} />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 sm:p-10 rounded-3xl shadow-xl border border-[var(--color-theme-border)]"
          >
            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="text-center py-12"
              >
                <div className="w-16 h-16 bg-brand-gold/10 text-brand-gold rounded-full flex items-center justify-center mx-auto mb-4 border border-brand-gold/30">
                  <Send className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--color-theme-text)] mb-2">تم الإرسال بنجاح!</h3>
                <p className="text-[var(--color-theme-text-muted)]">تم استلام طلبك بنجاح، وسيتواصل معك فريق الفندق قريباً.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 flex-1 overflow-y-auto scroll-hide pb-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-[11px] font-bold text-[var(--color-theme-text-muted)] mb-1 uppercase tracking-widest">الاسم الكريم</label>
                    <input required type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 border border-[var(--color-theme-border)] rounded-xl focus:outline-none focus:border-brand-gold bg-[var(--color-theme-bg-alt)] text-[var(--color-theme-text)]" placeholder="الاسم ثلاثي" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-[11px] font-bold text-[var(--color-theme-text-muted)] mb-1 uppercase tracking-widest">رقم الهاتف</label>
                    <input required type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-[var(--color-theme-border)] rounded-xl focus:outline-none focus:border-brand-gold bg-[var(--color-theme-bg-alt)] text-[var(--color-theme-text)]" dir="ltr" placeholder="+XXX XXX XXXXXX" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-[11px] font-bold text-[var(--color-theme-text-muted)] mb-1 uppercase tracking-widest">البريد الإلكتروني</label>
                  <input required type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border border-[var(--color-theme-border)] rounded-xl focus:outline-none focus:border-brand-gold bg-[var(--color-theme-bg-alt)] text-[var(--color-theme-text)]" dir="ltr" placeholder="email@example.com" />
                </div>

                <div>
                  <label htmlFor="roomType" className="block text-[11px] font-bold text-[var(--color-theme-text-muted)] mb-1 uppercase tracking-widest">نوع الغرفة</label>
                  <select id="roomType" name="roomType" value={formData.roomType} onChange={handleChange} className="w-full px-4 py-3 border border-[var(--color-theme-border)] rounded-xl focus:outline-none focus:border-brand-gold bg-[var(--color-theme-bg-alt)] text-[var(--color-theme-text)]">
                    <option value="غرفة فردية فاخرة">غرفة فردية فاخرة</option>
                    <option value="غرفة مزدوجة">غرفة مزدوجة</option>
                    <option value="جناح عائلي">جناح عائلي</option>
                    <option value="جناح ملكي">جناح ملكي</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="checkIn" className="block text-[11px] font-bold text-[var(--color-theme-text-muted)] mb-1 uppercase tracking-widest">تاريخ الوصول</label>
                    <input required type="date" id="checkIn" name="checkIn" value={formData.checkIn} onChange={handleChange} className="w-full px-4 py-3 border border-[var(--color-theme-border)] rounded-xl focus:outline-none focus:border-brand-gold bg-[var(--color-theme-bg-alt)] text-[var(--color-theme-text)]" />
                  </div>
                  <div>
                    <label htmlFor="checkOut" className="block text-[11px] font-bold text-[var(--color-theme-text-muted)] mb-1 uppercase tracking-widest">تاريخ المغادرة</label>
                    <input required type="date" id="checkOut" name="checkOut" value={formData.checkOut} onChange={handleChange} className="w-full px-4 py-3 border border-[var(--color-theme-border)] rounded-xl focus:outline-none focus:border-brand-gold bg-[var(--color-theme-bg-alt)] text-[var(--color-theme-text)]" />
                  </div>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-[11px] font-bold text-[var(--color-theme-text-muted)] mb-1 uppercase tracking-widest">ملاحظات إضافية</label>
                  <textarea id="notes" name="notes" rows={3} value={formData.notes} onChange={handleChange} className="w-full px-4 py-3 border border-[var(--color-theme-border)] rounded-xl focus:outline-none focus:border-brand-gold bg-[var(--color-theme-bg-alt)] text-[var(--color-theme-text)] resize-none" placeholder="أي طلبات خاصة..." />
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="w-full gold-gradient hover:brightness-110 text-black font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl mt-4 flex justify-center items-center gap-2"
                >
                  {status === 'submitting' ? 'جاري الإرسال...' : (
                    <>
                      <span>إرسال الطلب</span>
                      <Send className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
