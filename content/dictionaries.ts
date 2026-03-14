import { locales, type Locale } from '@/content/config';
import type { OfferKey } from '@/content/offers';

export type Dictionary = {
  languageLabel: string;
  dir: 'ltr' | 'rtl';
  nav: {
    offers: string;
    gallery: string;
    payments: string;
    booking: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
    trust: string[];
  };
  stats: { label: string; value: string }[];
  sectionTitles: {
    offers: string;
    offersLead: string;
    experience: string;
    experienceLead: string;
    gallery: string;
    galleryLead: string;
    payments: string;
    paymentsLead: string;
    booking: string;
    bookingLead: string;
    contact: string;
    contactLead: string;
  };
  why: { title: string; items: { title: string; text: string }[] };
  steps: { title: string; text: string }[];
  offers: Record<OfferKey, { title: string; blurb: string }>;
  includeLabels: Record<string, string>;
  pricing: {
    from: string;
    perPerson: string;
    perVehicle: string;
    estimatePrefix: string;
  };
  payments: {
    title: string;
    methods: { key: string; title: string; text: string; button: string }[];
    missingLink: string;
  };
  booking: {
    offer: string;
    date: string;
    travelers: string;
    lodging: string;
    language: string;
    notes: string;
    budget: string;
    submit: string;
    success: string;
    estimate: string;
    packageLabel: string;
    people: string;
    perVehicleHint: string;
  };
  contact: {
    whatsapp: string;
    email: string;
    socials: string;
    hours: string;
    availability: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
};

const sharedIncludeLabels = {
  'camel-guide': {
    en: 'Camel guide',
    es: 'Guía de camellos',
    fr: 'Guide chamelier',
    ar: 'مرافق للجمال',
  },
  'sunset-stop': {
    en: 'Sunset photo stop',
    es: 'Parada para fotos al atardecer',
    fr: 'Pause photo au coucher du soleil',
    ar: 'وقفة تصوير عند الغروب',
  },
  sandboarding: {
    en: 'Sandboarding included',
    es: 'Sandboarding incluido',
    fr: 'Sandboard inclus',
    ar: 'ساندبورد ضمن العرض',
  },
  'camel-arrival': {
    en: 'Camel or 4x4 arrival',
    es: 'Llegada en camello o 4x4',
    fr: 'Arrivée en chameau ou 4x4',
    ar: 'الوصول بالجمال أو 4x4',
  },
  'private-tent': {
    en: 'Private luxury tent',
    es: 'Jaima privada de lujo',
    fr: 'Tente privée de luxe',
    ar: 'خيمة خاصة فاخرة',
  },
  'dinner-breakfast': {
    en: 'Dinner & breakfast',
    es: 'Cena y desayuno',
    fr: 'Dîner et petit-déjeuner',
    ar: 'عشاء وفطور',
  },
  'berber-show': {
    en: 'Berber music show',
    es: 'Show de música bereber',
    fr: 'Animation de musique berbère',
    ar: 'سهرة موسيقى أمازيغية',
  },
  helmet: {
    en: 'Helmet & goggles',
    es: 'Casco y gafas',
    fr: 'Casque et lunettes',
    ar: 'خوذة ونظارات',
  },
  guide: {
    en: 'Local desert guide',
    es: 'Guía local del desierto',
    fr: 'Guide local du désert',
    ar: 'مرشد محلي صحراوي',
  },
  'photo-stops': {
    en: 'Photo stops on the dunes',
    es: 'Paradas fotográficas en las dunas',
    fr: 'Arrêts photo sur les dunes',
    ar: 'توقفات تصوير على الكثبان',
  },
  driver: {
    en: 'Private driver',
    es: 'Conductor privado',
    fr: 'Chauffeur privé',
    ar: 'سائق خاص',
  },
  khamlia: {
    en: 'Khamlia village visit',
    es: 'Visita a Khamlia',
    fr: 'Visite de Khamlia',
    ar: 'زيارة قرية الخملية',
  },
  'nomad-tea': {
    en: 'Nomad tea stop',
    es: 'Parada de té nómada',
    fr: 'Pause thé nomade',
    ar: 'استراحة شاي عند الرحل',
  },
  'panoramic-dunes': {
    en: 'Panoramic dune route',
    es: 'Ruta panorámica por las dunas',
    fr: 'Route panoramique dans les dunes',
    ar: 'مسار بانورامي وسط الكثبان',
  },
  transport: {
    en: 'Transport included',
    es: 'Transporte incluido',
    fr: 'Transport inclus',
    ar: 'النقل مشمول',
  },
  'camp-night': {
    en: '1 luxury camp night',
    es: '1 noche en campamento de lujo',
    fr: '1 nuit en camp de luxe',
    ar: 'ليلة واحدة في مخيم فاخر',
  },
  camel: {
    en: 'Camel ride',
    es: 'Paseo en camello',
    fr: 'Balade à dos de chameau',
    ar: 'جولة بالجمال',
  },
  'breakfast-dinner': {
    en: 'Breakfast & dinners',
    es: 'Desayunos y cenas',
    fr: 'Petits-déjeuners et dîners',
    ar: 'فطور وعشاء',
  },
} as const;

const dictionaries: Record<Locale, Dictionary> = {
  en: {
    languageLabel: 'English',
    dir: 'ltr',
    nav: { offers: 'Offers', gallery: 'Gallery', payments: 'Payments', booking: 'Booking', contact: 'Contact' },
    hero: {
      eyebrow: 'Luxury desert experiences in Merzouga',
      title: 'Erg Chebbi Luxury turns the Sahara into a premium booking journey.',
      subtitle:
        'Designed for international travelers who want cinematic dunes, real comfort, fast WhatsApp confirmation, and memorable desert adventures.',
      primary: 'Start booking',
      secondary: 'Talk on WhatsApp',
      trust: ['4 languages', 'Fast WhatsApp follow-up', 'Luxury camp & adventure offers'],
    },
    stats: [
      { value: '5', label: 'flagship experiences' },
      { value: '4', label: 'site languages' },
      { value: '24/7', label: 'lead capture & WhatsApp CTA' },
    ],
    sectionTitles: {
      offers: 'High-converting offers',
      offersLead: 'Built around the most common Merzouga experiences travelers actively book.',
      experience: 'A richer booking journey',
      experienceLead: 'Every screen is designed to move the visitor from inspiration to WhatsApp confirmation.',
      gallery: 'Real desert moodboard',
      galleryLead: 'Sample visuals use real Morocco and Merzouga desert imagery so the website already feels premium.',
      payments: 'Multiple payment options ready',
      paymentsLead: 'Buttons are already in place. Once you send the final payment links, they become live instantly.',
      booking: 'Interactive booking engine',
      bookingLead: 'Choose an experience, set date and travelers, get an instant estimate, then continue on WhatsApp.',
      contact: 'Direct contact channels',
      contactLead: 'Instagram, Facebook, TikTok, email, and WhatsApp are integrated in the interface.',
    },
    why: {
      title: 'Why this structure works',
      items: [
        { title: 'Luxury visual language', text: 'Dark desert palette, warm gold highlights, blur layers, and motion-driven section reveals.' },
        { title: 'Fast conversion path', text: 'Offer cards, sticky actions, pricing estimate, and WhatsApp handoff reduce booking friction.' },
        { title: 'Scalable stack', text: 'Next.js, TypeScript, Motion, and Supabase-ready APIs give you a modern foundation.' },
      ],
    },
    steps: [
      { title: 'Choose your offer', text: 'Camel sunset, luxury camp, quad adventure, private 4x4, or a 3-day desert escape.' },
      { title: 'Build your request', text: 'Select date, travelers, language, and add notes or budget details.' },
      { title: 'Capture and follow up', text: 'The form stores the request and immediately prepares a WhatsApp message for quick conversion.' },
    ],
    offers: {
      camelSunset: { title: 'Sunset Camel Ride', blurb: 'A short but iconic Erg Chebbi entry point for couples, families, and first-time visitors.' },
      luxuryCamp: { title: 'Luxury Desert Camp', blurb: 'The strongest flagship package: sunset arrival, dinner, Berber ambiance, sunrise, and comfort.' },
      quadAdventure: { title: 'Quad Adventure', blurb: 'A high-energy dune session designed for guests who want speed, visuals, and adrenaline.' },
      private4x4: { title: 'Private 4x4 Discovery', blurb: 'A private circuit across dunes, villages, and nomad stops for guests who want comfort and range.' },
      marrakechEscape: { title: '3-Day Marrakech to Merzouga', blurb: 'A premium multi-day tour concept for travelers who want transport and a full desert escape.' },
    },
    includeLabels: Object.fromEntries(Object.entries(sharedIncludeLabels).map(([k, v]) => [k, v.en])) as Record<string, string>,
    pricing: { from: 'From', perPerson: '/person', perVehicle: '/vehicle', estimatePrefix: 'Estimated total' },
    payments: {
      title: 'Payment methods ready for linking',
      methods: [
        { key: 'stripe', title: 'Card checkout', text: 'Use this when you add your future Stripe or card-payment link.', button: 'Open payment link' },
        { key: 'paypal', title: 'PayPal', text: 'Perfect for travelers who prefer fast online international payments.', button: 'Open PayPal' },
        { key: 'cmi', title: 'Morocco gateway / CMI', text: 'Reserve a local gateway slot for your Moroccan payment provider.', button: 'Open gateway' },
        { key: 'bank', title: 'Deposit / bank transfer', text: 'Use this card for a booking deposit link or manual bank instructions.', button: 'Open deposit' },
      ],
      missingLink: 'Link coming soon',
    },
    booking: {
      offer: 'Experience',
      date: 'Arrival date',
      travelers: 'Travelers',
      lodging: 'Stay style',
      language: 'Preferred language',
      notes: 'Notes',
      budget: 'Budget or special request',
      submit: 'Save request & open WhatsApp',
      success: 'Your request is prepared. Continue on WhatsApp to confirm availability.',
      estimate: 'Live estimate',
      packageLabel: 'Package',
      people: 'people',
      perVehicleHint: 'For vehicle-based offers, the estimate assumes one vehicle for up to 4 travelers.',
    },
    contact: {
      whatsapp: 'WhatsApp priority line',
      email: 'Email',
      socials: 'Social channels',
      hours: 'Response rhythm',
      availability: 'Fast follow-up through WhatsApp and social DM.',
    },
    footer: {
      tagline: 'Luxury desert experiences, direct booking, multilingual storytelling, and fast social conversion.',
      rights: 'All rights reserved.',
    },
  },
  es: {
    languageLabel: 'Español',
    dir: 'ltr',
    nav: { offers: 'Ofertas', gallery: 'Galería', payments: 'Pagos', booking: 'Reserva', contact: 'Contacto' },
    hero: {
      eyebrow: 'Experiencias de lujo en el desierto de Merzouga',
      title: 'Erg Chebbi Luxury convierte el Sahara en una experiencia premium de reserva.',
      subtitle:
        'Pensado para viajeros internacionales que buscan dunas cinematográficas, confort real, confirmación rápida por WhatsApp y aventuras inolvidables.',
      primary: 'Empezar reserva',
      secondary: 'Hablar por WhatsApp',
      trust: ['4 idiomas', 'Seguimiento rápido por WhatsApp', 'Campamento de lujo y aventuras'],
    },
    stats: [
      { value: '5', label: 'experiencias principales' },
      { value: '4', label: 'idiomas del sitio' },
      { value: '24/7', label: 'captación de leads y CTA WhatsApp' },
    ],
    sectionTitles: {
      offers: 'Ofertas con alta conversión',
      offersLead: 'Construidas alrededor de las experiencias de Merzouga que más reservan los viajeros.',
      experience: 'Una reserva más potente',
      experienceLead: 'Cada pantalla está diseñada para mover al visitante desde la inspiración hasta la confirmación por WhatsApp.',
      gallery: 'Moodboard real del desierto',
      galleryLead: 'Las imágenes de muestra usan escenas reales de Marruecos y Merzouga para que el sitio ya se vea premium.',
      payments: 'Múltiples pagos listos',
      paymentsLead: 'Los botones ya están preparados. Cuando envíes los enlaces finales de pago, quedarán activos al instante.',
      booking: 'Motor interactivo de reserva',
      bookingLead: 'Elige experiencia, fecha y viajeros, obtén un presupuesto inmediato y continúa por WhatsApp.',
      contact: 'Canales directos de contacto',
      contactLead: 'Instagram, Facebook, TikTok, email y WhatsApp ya están integrados.',
    },
    why: {
      title: 'Por qué esta estructura funciona',
      items: [
        { title: 'Lenguaje visual de lujo', text: 'Paleta oscura del desierto, detalles dorados, capas blur y animaciones elegantes.' },
        { title: 'Ruta de conversión rápida', text: 'Tarjetas de ofertas, acciones fijas, presupuesto estimado y traspaso a WhatsApp.' },
        { title: 'Tecnología escalable', text: 'Next.js, TypeScript, Motion y APIs listas para Supabase crean una base moderna.' },
      ],
    },
    steps: [
      { title: 'Elige tu oferta', text: 'Paseo en camello, campamento de lujo, quad, 4x4 privado o escape de 3 días.' },
      { title: 'Configura tu solicitud', text: 'Selecciona fecha, viajeros, idioma y añade notas o presupuesto.' },
      { title: 'Captura y seguimiento', text: 'El formulario guarda la solicitud y prepara un mensaje de WhatsApp para convertir más rápido.' },
    ],
    offers: {
      camelSunset: { title: 'Paseo en Camello al Atardecer', blurb: 'Entrada icónica a Erg Chebbi para parejas, familias y viajeros primerizos.' },
      luxuryCamp: { title: 'Campamento de Lujo', blurb: 'El paquete estrella: llegada al atardecer, cena, ambiente bereber, amanecer y confort.' },
      quadAdventure: { title: 'Aventura en Quad', blurb: 'Una sesión en dunas llena de energía para quienes buscan velocidad y adrenalina.' },
      private4x4: { title: 'Descubrimiento Privado en 4x4', blurb: 'Circuito privado por dunas, pueblos y paradas nómadas con máximo confort.' },
      marrakechEscape: { title: 'Marrakech a Merzouga en 3 Días', blurb: 'Concepto premium multiday para viajeros que quieren transporte y desierto completo.' },
    },
    includeLabels: Object.fromEntries(Object.entries(sharedIncludeLabels).map(([k, v]) => [k, v.es])) as Record<string, string>,
    pricing: { from: 'Desde', perPerson: '/persona', perVehicle: '/vehículo', estimatePrefix: 'Total estimado' },
    payments: {
      title: 'Métodos de pago listos para enlazar',
      methods: [
        { key: 'stripe', title: 'Pago con tarjeta', text: 'Úsalo cuando añadas tu enlace final de tarjeta o Stripe.', button: 'Abrir pago' },
        { key: 'paypal', title: 'PayPal', text: 'Ideal para viajeros que prefieren un pago internacional rápido.', button: 'Abrir PayPal' },
        { key: 'cmi', title: 'Pasarela Marruecos / CMI', text: 'Reserva este espacio para tu proveedor de pago marroquí.', button: 'Abrir pasarela' },
        { key: 'bank', title: 'Depósito / transferencia', text: 'Usa esta tarjeta para un enlace de señal o instrucciones bancarias.', button: 'Abrir depósito' },
      ],
      missingLink: 'Enlace próximamente',
    },
    booking: {
      offer: 'Experiencia', date: 'Fecha de llegada', travelers: 'Viajeros', lodging: 'Estilo de estancia', language: 'Idioma preferido', notes: 'Notas', budget: 'Presupuesto o petición especial', submit: 'Guardar solicitud y abrir WhatsApp', success: 'Tu solicitud está lista. Continúa en WhatsApp para confirmar disponibilidad.', estimate: 'Presupuesto en vivo', packageLabel: 'Paquete', people: 'personas', perVehicleHint: 'Para ofertas por vehículo, el cálculo supone un vehículo por hasta 4 viajeros.'
    },
    contact: { whatsapp: 'Línea prioritaria de WhatsApp', email: 'Correo', socials: 'Redes sociales', hours: 'Ritmo de respuesta', availability: 'Seguimiento rápido por WhatsApp y mensajes directos.' },
    footer: { tagline: 'Experiencias de lujo en el desierto, reserva directa, historia multilingüe y conversión social rápida.', rights: 'Todos los derechos reservados.' },
  },
  fr: {
    languageLabel: 'Français',
    dir: 'ltr',
    nav: { offers: 'Offres', gallery: 'Galerie', payments: 'Paiements', booking: 'Réservation', contact: 'Contact' },
    hero: {
      eyebrow: 'Expériences de luxe dans le désert de Merzouga',
      title: 'Erg Chebbi Luxury transforme le Sahara en parcours de réservation premium.',
      subtitle:
        'Conçu pour les voyageurs internationaux qui veulent des dunes spectaculaires, un vrai confort, une confirmation rapide via WhatsApp et des aventures mémorables.',
      primary: 'Commencer la réservation',
      secondary: 'Parler sur WhatsApp',
      trust: ['4 langues', 'Suivi rapide sur WhatsApp', 'Camp de luxe et aventures'],
    },
    stats: [
      { value: '5', label: 'expériences phares' },
      { value: '4', label: 'langues du site' },
      { value: '24/7', label: 'capture des leads et CTA WhatsApp' },
    ],
    sectionTitles: {
      offers: 'Offres à forte conversion',
      offersLead: 'Construites autour des expériences de Merzouga que les voyageurs réservent le plus.',
      experience: 'Un parcours de réservation plus fort',
      experienceLead: 'Chaque écran pousse le visiteur de l’inspiration à la confirmation via WhatsApp.',
      gallery: 'Moodboard réel du désert',
      galleryLead: 'Les visuels utilisent déjà de vraies images du Maroc et de Merzouga pour un rendu premium.',
      payments: 'Plusieurs options de paiement prêtes',
      paymentsLead: 'Les boutons sont déjà en place. Dès que vous envoyez les vrais liens de paiement, ils deviennent actifs.',
      booking: 'Moteur de réservation interactif',
      bookingLead: 'Choisissez l’expérience, la date et le nombre de voyageurs, obtenez une estimation immédiate puis continuez sur WhatsApp.',
      contact: 'Canaux de contact directs',
      contactLead: 'Instagram, Facebook, TikTok, email et WhatsApp sont intégrés.',
    },
    why: {
      title: 'Pourquoi cette structure fonctionne',
      items: [
        { title: 'Langage visuel premium', text: 'Palette sombre du désert, accents dorés, couches floues et animations élégantes.' },
        { title: 'Chemin de conversion rapide', text: 'Cartes d’offres, actions flottantes, estimation de prix et transfert vers WhatsApp.' },
        { title: 'Stack évolutif', text: 'Next.js, TypeScript, Motion et des API prêtes pour Supabase.' },
      ],
    },
    steps: [
      { title: 'Choisissez votre offre', text: 'Coucher de soleil à dos de chameau, camp de luxe, quad, 4x4 privé ou circuit 3 jours.' },
      { title: 'Construisez votre demande', text: 'Choisissez date, voyageurs, langue et ajoutez vos notes ou votre budget.' },
      { title: 'Capture et relance', text: 'Le formulaire enregistre la demande et prépare immédiatement un message WhatsApp.' },
    ],
    offers: {
      camelSunset: { title: 'Balade en chameau au coucher du soleil', blurb: 'Une entrée iconique à Erg Chebbi pour couples, familles et premiers visiteurs.' },
      luxuryCamp: { title: 'Camp de luxe dans le désert', blurb: 'Le package phare : arrivée au coucher du soleil, dîner, ambiance berbère, lever du soleil et confort.' },
      quadAdventure: { title: 'Aventure en quad', blurb: 'Une session dynamique dans les dunes pour les voyageurs en quête de vitesse et d’adrénaline.' },
      private4x4: { title: 'Découverte privée en 4x4', blurb: 'Circuit privé entre dunes, villages et arrêts nomades pour un niveau de confort supérieur.' },
      marrakechEscape: { title: 'Marrakech à Merzouga en 3 jours', blurb: 'Concept premium multi-jours pour les voyageurs qui veulent transport et grande évasion désertique.' },
    },
    includeLabels: Object.fromEntries(Object.entries(sharedIncludeLabels).map(([k, v]) => [k, v.fr])) as Record<string, string>,
    pricing: { from: 'À partir de', perPerson: '/personne', perVehicle: '/véhicule', estimatePrefix: 'Total estimé' },
    payments: {
      title: 'Méthodes de paiement prêtes à connecter',
      methods: [
        { key: 'stripe', title: 'Paiement par carte', text: 'À utiliser quand vous ajoutez votre lien carte ou Stripe.', button: 'Ouvrir le paiement' },
        { key: 'paypal', title: 'PayPal', text: 'Idéal pour les voyageurs qui préfèrent un paiement international rapide.', button: 'Ouvrir PayPal' },
        { key: 'cmi', title: 'Passerelle Maroc / CMI', text: 'Espace réservé à votre futur fournisseur de paiement marocain.', button: 'Ouvrir la passerelle' },
        { key: 'bank', title: 'Acompte / virement', text: 'Utilisez cette carte pour un lien d’acompte ou des instructions bancaires.', button: 'Ouvrir l’acompte' },
      ],
      missingLink: 'Lien bientôt disponible',
    },
    booking: {
      offer: 'Expérience', date: 'Date d’arrivée', travelers: 'Voyageurs', lodging: 'Style de séjour', language: 'Langue souhaitée', notes: 'Notes', budget: 'Budget ou demande spéciale', submit: 'Enregistrer et ouvrir WhatsApp', success: 'Votre demande est prête. Continuez sur WhatsApp pour confirmer la disponibilité.', estimate: 'Estimation en direct', packageLabel: 'Forfait', people: 'personnes', perVehicleHint: 'Pour les offres par véhicule, le calcul suppose un véhicule pour 4 voyageurs maximum.'
    },
    contact: { whatsapp: 'Ligne WhatsApp prioritaire', email: 'Email', socials: 'Réseaux sociaux', hours: 'Rythme de réponse', availability: 'Réponse rapide via WhatsApp et messages privés.' },
    footer: { tagline: 'Expériences désert premium, réservation directe, narration multilingue et conversion rapide.', rights: 'Tous droits réservés.' },
  },
  ar: {
    languageLabel: 'العربية',
    dir: 'rtl',
    nav: { offers: 'العروض', gallery: 'المعرض', payments: 'الدفع', booking: 'الحجز', contact: 'التواصل' },
    hero: {
      eyebrow: 'تجارب صحراوية فاخرة في مرزوكة',
      title: 'Erg Chebbi Luxury يحوّل صحراء مرزوكة إلى تجربة حجز فاخرة وقوية.',
      subtitle:
        'الموقع موجه للزوار الدوليين الذين يبحثون عن كثبان مذهلة، راحة حقيقية، تفاعل سريع عبر واتساب، وتجارب لا تُنسى داخل الصحراء.',
      primary: 'ابدأ الحجز',
      secondary: 'تواصل عبر واتساب',
      trust: ['4 لغات', 'متابعة سريعة عبر واتساب', 'مخيم فاخر ومغامرات صحراوية'],
    },
    stats: [
      { value: '5', label: 'عروض رئيسية' },
      { value: '4', label: 'لغات الموقع' },
      { value: '24/7', label: 'التقاط الطلبات وتحويلها لواتساب' },
    ],
    sectionTitles: {
      offers: 'عروض قوية للبيع',
      offersLead: 'تم ترتيبها حول أكثر التجارب طلبًا في مرزوكة من طرف المسافرين.',
      experience: 'رحلة حجز أغنى وأقوى',
      experienceLead: 'كل شاشة في الموقع تدفع الزائر من الإبهار البصري إلى تأكيد الطلب عبر واتساب.',
      gallery: 'معرض بصري حقيقي للصحراء',
      galleryLead: 'تم استعمال صور حقيقية من المغرب ومرزوكة حتى يبدو الموقع فخمًا من البداية.',
      payments: 'خيارات دفع متعددة جاهزة',
      paymentsLead: 'أماكن أزرار الدفع جاهزة الآن. عندما ترسل روابط الدفع النهائية تصبح مفعلة مباشرة.',
      booking: 'محرك حجز تفاعلي',
      bookingLead: 'اختر العرض، التاريخ، عدد المسافرين، واحصل على تقدير فوري ثم أكمل عبر واتساب.',
      contact: 'قنوات تواصل مباشرة',
      contactLead: 'تم دمج Instagram وFacebook وTikTok والبريد وWhatsApp داخل الواجهة.',
    },
    why: {
      title: 'لماذا هذه البنية قوية',
      items: [
        { title: 'هوية بصرية فاخرة', text: 'ألوان صحراوية داكنة ولمسات ذهبية وضبابيات خفيفة وتحركات حديثة.' },
        { title: 'مسار تحويل سريع', text: 'بطاقات عروض واضحة، أزرار ثابتة، تقدير السعر، وتحويل مباشر إلى واتساب.' },
        { title: 'تقنيات حديثة قابلة للتوسع', text: 'Next.js وTypeScript وMotion وواجهات جاهزة لربط Supabase.' },
      ],
    },
    steps: [
      { title: 'اختر العرض المناسب', text: 'جولة جمال عند الغروب، مخيم فاخر، كواد، 4x4 خاص، أو رحلة 3 أيام من مراكش.' },
      { title: 'كوّن طلبك', text: 'حدد التاريخ، عدد المسافرين، اللغة، وأضف ملاحظاتك أو ميزانيتك.' },
      { title: 'احفظ الطلب وتابع بسرعة', text: 'النموذج يحفظ الطلب في النظام ويجهز رسالة واتساب جاهزة للمتابعة السريعة.' },
    ],
    offers: {
      camelSunset: { title: 'جولة جمال وقت الغروب', blurb: 'عرض مثالي للأزواج والعائلات والزوار الذين يزورون مرزوكة لأول مرة.' },
      luxuryCamp: { title: 'مخيم صحراوي فاخر', blurb: 'أقوى عرض رئيسي: وصول عند الغروب، عشاء، أجواء أمازيغية، شروق، وراحة حقيقية.' },
      quadAdventure: { title: 'مغامرة الكواد', blurb: 'تجربة مليئة بالحماس فوق الكثبان لعشاق السرعة والصور القوية.' },
      private4x4: { title: 'اكتشاف خاص بسيارة 4x4', blurb: 'دورة خاصة عبر الكثبان والقرى وتوقفات الرحل لزوار يبحثون عن راحة ومدى أكبر.' },
      marrakechEscape: { title: 'رحلة 3 أيام من مراكش إلى مرزوكة', blurb: 'فكرة عرض فاخر متعدد الأيام للمسافرين الذين يريدون النقل وتجربة صحراوية كاملة.' },
    },
    includeLabels: Object.fromEntries(Object.entries(sharedIncludeLabels).map(([k, v]) => [k, v.ar])) as Record<string, string>,
    pricing: { from: 'ابتداءً من', perPerson: '/للشخص', perVehicle: '/للسيارة', estimatePrefix: 'التقدير الإجمالي' },
    payments: {
      title: 'طرق الدفع جاهزة للربط',
      methods: [
        { key: 'stripe', title: 'دفع بالبطاقة', text: 'استعمل هذه البطاقة عندما تضيف رابط Stripe أو رابط الدفع بالبطاقة.', button: 'فتح رابط الدفع' },
        { key: 'paypal', title: 'PayPal', text: 'مناسب للمسافرين الذين يفضلون الدفع الدولي السريع أونلاين.', button: 'فتح PayPal' },
        { key: 'cmi', title: 'بوابة مغربية / CMI', text: 'مكان جاهز لربط بوابتك المغربية لاحقًا.', button: 'فتح البوابة' },
        { key: 'bank', title: 'عربون / تحويل بنكي', text: 'يمكن استعمالها لرابط عربون أو تعليمات تحويل يدوي.', button: 'فتح العربون' },
      ],
      missingLink: 'الرابط سيضاف لاحقًا',
    },
    booking: {
      offer: 'التجربة', date: 'تاريخ الوصول', travelers: 'عدد المسافرين', lodging: 'نوع الإقامة', language: 'اللغة المفضلة', notes: 'ملاحظات', budget: 'الميزانية أو طلب خاص', submit: 'حفظ الطلب وفتح واتساب', success: 'تم تجهيز طلبك. أكمل عبر واتساب لتأكيد التوفر.', estimate: 'التقدير المباشر', packageLabel: 'الباقة', people: 'أشخاص', perVehicleHint: 'في العروض التي تعتمد على السيارة، يتم احتساب سيارة واحدة لكل 4 مسافرين كحد أقصى.'
    },
    contact: { whatsapp: 'واتساب الأولوية', email: 'البريد الإلكتروني', socials: 'وسائل التواصل', hours: 'سرعة الرد', availability: 'متابعة سريعة عبر واتساب والرسائل الخاصة.' },
    footer: { tagline: 'تجارب صحراوية فاخرة، حجز مباشر، سرد متعدد اللغات، وتحويل سريع عبر وسائل التواصل.', rights: 'جميع الحقوق محفوظة.' },
  },
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
