import { MapPin, Phone, Mail, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-theme-bg-alt)] pt-20 pb-10 text-[var(--color-theme-text)] border-t border-[var(--color-theme-border)] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 gold-gradient"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <h3 className="font-serif text-3xl font-bold text-brand-gold mb-6 tracking-wide">فندق الأفق</h3>
            <p className="text-[var(--color-theme-text-muted)] text-xs uppercase tracking-[0.2em] mb-4 -mt-4 opacity-70">Royal Horizon Hotel</p>
            <p className="text-[var(--color-theme-text-muted)] font-light leading-relaxed mb-6 text-sm">
              عنوان الفخامة والرقي، حيث تلتقي الأصالة بالحداثة لتصنع لك ذكريات لا تُنسى في كل لحظة تقضيها معنا.
            </p>
            <div className="flex gap-4">
               <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-theme-border)] flex items-center justify-center hover:bg-brand-gold hover:text-black transition-colors text-[var(--color-theme-text)] border border-[var(--color-theme-border)]">
                 <Facebook className="w-4 h-4" />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-theme-border)] flex items-center justify-center hover:bg-brand-gold hover:text-black transition-colors text-[var(--color-theme-text)] border border-[var(--color-theme-border)]">
                 <Instagram className="w-4 h-4" />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-theme-border)] flex items-center justify-center hover:bg-brand-gold hover:text-black transition-colors text-[var(--color-theme-text)] border border-[var(--color-theme-border)]">
                 <Twitter className="w-4 h-4" />
               </a>
            </div>
          </div>

          <div>
            <h4 className="text-[var(--color-theme-text)] font-bold mb-6 text-sm uppercase tracking-widest">روابط سريعة</h4>
            <ul className="space-y-4 text-[var(--color-theme-text-muted)] text-sm">
              <li><a href="#home" className="hover:text-brand-gold transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-brand-gold"></span>الرئيسية</a></li>
              <li><a href="#rooms" className="hover:text-brand-gold transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-brand-gold opacity-0 hover:opacity-100"></span>الغرف والأجنحة</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-brand-gold opacity-0 hover:opacity-100"></span>المرافق والخدمات</a></li>
              <li><a href="#videos" className="hover:text-brand-gold transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-brand-gold opacity-0 hover:opacity-100"></span>فيديوهات الفندق</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[var(--color-theme-text)] font-bold mb-6 text-sm uppercase tracking-widest">معلومات التواصل</h4>
            <ul className="space-y-4 text-[var(--color-theme-text-muted)] text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-1" />
                <span>شارع الفخامة، قلب المدينة المفتوح، الواجهة البحرية</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span dir="ltr">+971 12 345 6789</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>info@royalhorizon.com</span>
              </li>
            </ul>
          </div>

          <div>
             <h4 className="text-[var(--color-theme-text)] font-bold mb-6 text-sm uppercase tracking-widest">نشرة الفندق</h4>
             <p className="text-[var(--color-theme-text-muted)] font-light mb-4 text-sm">اشترك ليصلك جديد عروضنا والحزم الخاصة.</p>
             <form className="flex border border-[var(--color-theme-border)] rounded-xl overflow-hidden" onSubmit={(e) => e.preventDefault()}>
               <input type="email" placeholder="بريدك الإلكتروني" className="w-full px-4 py-3 bg-[var(--color-theme-bg)] focus:outline-none focus:bg-[var(--color-theme-border)] text-[var(--color-theme-text)] text-sm transition-colors" />
               <button type="submit" className="gold-gradient text-black px-6 py-3 font-bold hover:brightness-110 transition-all text-sm">
                 اشترك
               </button>
             </form>
          </div>

        </div>

        <div className="pt-8 border-t border-[var(--color-theme-border)] text-center flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[var(--color-theme-text-muted)] font-light uppercase tracking-widest opacity-80">
          <p>&copy; {new Date().getFullYear()} فندق الأفق الملكي.</p>
          <div className="flex flex-col items-end gap-1">
             <p className="text-brand-gold font-bold">مشروع جامعي: تقنيات الوسائط المتعددة</p>
             <p>تم التصميم لعرض النصوص، الصور، الصوت، الفيديو، والحركة بتجربة فاخرة.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
