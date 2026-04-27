import { Wifi, Utensils, Waves, Dumbbell, Clock, ConciergeBell, Car, Video } from 'lucide-react';

export const services = [
  {
    id: 'room-service',
    title: 'خدمة الغرف',
    description: 'استمتع بأشهى المأكولات والمشروبات في غرفتك على مدار الساعة بضغطة زر.',
    icon: ConciergeBell
  },
  {
    id: 'restaurant',
    title: 'مطعم فاخر',
    description: 'تذوق أطباقاً عالمية ومحلية بأيدي أمهر الطهاة في أجواء ساحرة.',
    icon: Utensils
  },
  {
    id: 'pool',
    title: 'مسبح بانورامي',
    description: 'استرخ في مسبحنا الداخلي والخارجي مع إطلالة بانورامية رائعة.',
    icon: Waves
  },
  {
    id: 'gym',
    title: 'صالة رياضية',
    description: 'حافظ على لياقتك مع أحدث الأجهزة الرياضية والمدربين المتخصصين.',
    icon: Dumbbell
  },
  {
    id: 'reception',
    title: 'استقبال 24 ساعة',
    description: 'طاقم عملنا متواجد دائماً لخدمتك وتلبية احتياجاتك في أي وقت.',
    icon: Clock
  },
  {
    id: 'internet',
    title: 'إنترنت مجاني سريع',
    description: 'أنجز أعمالك وابقى على تواصل مع إنترنت فائق السرعة في كافة الأرجاء.',
    icon: Wifi
  },
  {
    id: 'conference',
    title: 'قاعة مؤتمرات',
    description: 'قاعات مجهزة بأحدث التقنيات السمعية والبصرية لاجتماعاتك ومناسباتك.',
    icon: Video
  },
  {
    id: 'parking',
    title: 'مواقف سيارات',
    description: 'مواقف آمنة وخاصة لسيارتك مع توفر خدمة صف السيارات المجانية.',
    icon: Car
  }
];
