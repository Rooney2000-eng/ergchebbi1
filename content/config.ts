export const siteConfig = {
  brand: 'Erg Chebbi Luxury',
  domain: 'ergchebbiluxury.com',
  whatsappNumber: '212691999897',
  whatsappDisplay: '+212 691 999 897',
  email: 'Soufianechahid30@gmail.com',
  social: {
    instagram: 'https://www.instagram.com/positano_store1?igsh=MTdybmxxaXozOHhkcw%3D%3D&utm_source=qr',
    facebook: 'https://www.facebook.com/share/18MJ4h2CHG/?mibextid=wwXIfr',
    tiktok: 'https://www.tiktok.com/@soufiane_ft10?_r=1&_t=ZN-94ghEwiTHDK',
    whatsapp: 'https://wa.me/212691999897',
  },
  payments: {
    stripe: process.env.NEXT_PUBLIC_PAYMENT_STRIPE_URL || '',
    paypal: process.env.NEXT_PUBLIC_PAYMENT_PAYPAL_URL || '',
    cmi: process.env.NEXT_PUBLIC_PAYMENT_CMI_URL || '',
    bank: process.env.NEXT_PUBLIC_PAYMENT_BANK_URL || '',
  },
  images: {
    hero: 'https://images.pexels.com/photos/29107889/pexels-photo-29107889.jpeg?auto=compress&cs=tinysrgb&w=1800',
    camel: 'https://images.pexels.com/photos/30736697/pexels-photo-30736697.jpeg?auto=compress&cs=tinysrgb&w=1200',
    quad: 'https://images.pexels.com/photos/11294565/pexels-photo-11294565.jpeg?auto=compress&cs=tinysrgb&w=1200',
    atv: 'https://images.pexels.com/photos/33006262/pexels-photo-33006262.jpeg?auto=compress&cs=tinysrgb&w=1200',
    camp: 'https://images.pexels.com/photos/35282517/pexels-photo-35282517.jpeg?auto=compress&cs=tinysrgb&w=1200',
    dunes: 'https://images.pexels.com/photos/4805548/pexels-photo-4805548.jpeg?auto=compress&cs=tinysrgb&w=1200',
    sunset: 'https://images.pexels.com/photos/19190945/pexels-photo-19190945.jpeg?auto=compress&cs=tinysrgb&w=1200',
    campNomad: 'https://images.pexels.com/photos/36205808/pexels-photo-36205808.jpeg?auto=compress&cs=tinysrgb&w=1200',
    offroad: 'https://images.pexels.com/photos/33566024/pexels-photo-33566024.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
} as const;

export const locales = ['en', 'es', 'fr', 'ar'] as const;
export type Locale = (typeof locales)[number];
