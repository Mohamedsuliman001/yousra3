import { MEDIA_LINKS } from './media';

export interface Room {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  capacity: string;
  rating: number;
  features: string[];
  image: string;
  imageFormat: 'JPG' | 'PNG' | 'GIF' | 'WEBP';
  audio: string;
  audioFormat: 'MP3' | 'WAV' | 'M4A' | 'OGG';
}

export const rooms: Room[] = [
  {
    id: 'room-single',
    name: 'غرفة فردية فاخرة',
    shortDescription: 'إقامة هادئة ومريحة مصممة بعناية للمسافر الفردي.',
    fullDescription: 'تتميز غرفتنا الفردية الفاخرة بتصميم عصري يجمع بين الراحة والأناقة. توفر المساحة المثالية للاسترخاء بعد يوم طويل من العمل أو السياحة، مع سرير وثير وتجهيزات متكاملة تلبي كافة احتياجاتك.',
    price: 150,
    capacity: 'شخص واحد',
    rating: 4.8,
    features: ['واي فاي مجاني', 'تكييف', 'تلفاز ذكي', 'مساحة عمل', 'إفطار مجاني'],
    image: MEDIA_LINKS.images.jpg,
    imageFormat: 'JPG',
    audio: MEDIA_LINKS.audio.mp3,
    audioFormat: 'MP3'
  },
  {
    id: 'room-double',
    name: 'غرفة مزدوجة',
    shortDescription: 'مساحة رحبة وتصميم أنيق مناسب للأزواج، مع إطلالة خلابة.',
    fullDescription: 'اكتشف معنى الراحة المطلقة في غرفتنا المزدوجة التي صُممت لتوفر تجربة لا تُنسى للأزواج. تتميز بأثاث فاخر، إضاءة مدروسة، وشرفة خاصة توفر إطلالة جزئية على معالم المدينة.',
    price: 250,
    capacity: 'شخصان',
    rating: 4.9,
    features: ['واي فاي مجاني', 'تكييف', 'تلفاز ذكي', 'حمام فاخر', 'ماكينة قهوة'],
    image: MEDIA_LINKS.images.png,
    imageFormat: 'PNG',
    audio: MEDIA_LINKS.audio.wav,
    audioFormat: 'WAV'
  },
  {
    id: 'room-family',
    name: 'جناح عائلي',
    shortDescription: 'جناح متكامل يجمع العائلة في مكان واحد بخصوصية تامة واستقلالية.',
    fullDescription: 'صُمم هذا الجناح خصيصًا ليناسب العائلات الباحثة عن الرفاهية والمساحة. يضم غرفتي نوم منفصلتين وصالة معيشة واسعة لتشعر وكأنك في منزلك، مع خدمات مخصصة للأطفال ومساحات للعب.',
    price: 450,
    capacity: '٤-٥ أشخاص',
    rating: 4.7,
    features: ['واي فاي مجاني', 'غرفتان منفصلتان', 'صالة معيشة', 'خدمة غرف', 'مطبخ صغير'],
    image: MEDIA_LINKS.images.gif,
    imageFormat: 'GIF',
    audio: MEDIA_LINKS.audio.m4a,
    audioFormat: 'M4A'
  },
  {
    id: 'room-royal',
    name: 'الجناح الملكي',
    shortDescription: 'قمة الفخامة والرفاهية العصرية، إقامة لا تُنسى للشخصيات الهامة.',
    fullDescription: 'يعتبر الجناح الملكي درة تاج فندق الأفق الملكي. يوفر مساحات شاسعة، ديكورات ذهبية فخمة، حمام جاكوزي خاص، بالإضافة إلى مساعد شخصي متاح على مدار الساعة لتلبية كافة طلباتك بخدمة 5 نجوم عالية الجودة.',
    price: 1200,
    capacity: 'شخصان (قابل للزيادة)',
    rating: 5.0,
    features: ['خدمة مساعد شخصي', 'جاكوزي خاص', 'إطلالة بانورامية مميزة', 'نادي صحي مجاني', 'سيارة فاخرة للتنقلات'],
    image: MEDIA_LINKS.images.webp,
    imageFormat: 'WEBP',
    audio: MEDIA_LINKS.audio.ogg,
    audioFormat: 'OGG'
  }
];
