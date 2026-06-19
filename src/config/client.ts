/**
 * Lumen Szépségszalon — single source of truth for brand + site content.
 *
 * Brand/content lives here so a non-technical client can be onboarded by
 * editing one typed file. The homepage (`src/pages/index.astro`) and the
 * navigation/footer/theme read from this module.
 *
 * Note: brand colours are mirrored into CSS custom properties in
 * `src/components/CustomStyles.astro` (it imports from here), because Tailwind
 * needs the values as CSS variables at build time.
 */

export interface NavLink {
  text: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  /** Tabler icon name, e.g. "tabler:scissors". */
  icon: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface PricingPackage {
  title: string;
  subtitle?: string;
  price: string;
  period: string;
  items: string[];
  highlighted?: boolean;
  ribbonTitle?: string;
}

export interface TestimonialItem {
  title?: string;
  testimonial: string;
  name: string;
  job?: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export const client = {
  name: 'Lumen Szépségszalon',
  tagline: 'Prémium szépségszalon Budapest belvárosában',
  description:
    'A Lumen Szépségszalon a modern eleganciát és a személyre szabott szépségápolást ötvözi Budapest szívében — hajvágás, hajfestés, manikűr, arckezelés és sminktetoválás a legmagasabb színvonalon.',

  bookingUrl: 'https://calendly.com/demo',

  contact: {
    phone: '+36 1 234 5678',
    email: 'hello@lumenszepsegszalon.hu',
    street: 'Váci utca 12.',
    city: 'Budapest',
    postalCode: '1052',
    country: 'HU',
  } satisfies ContactInfo,

  brand: {
    colors: {
      primary: '#BE185D',
      primaryDark: '#9D174D',
      accent: '#D4AF37',
    },
  },

  hero: {
    tagline: 'Prémium szépségszalon Budapest szívében',
    headline: 'Ébredjen rá a saját ragyogására',
    subheadline:
      'A Lumen Szépségszalonban nem csupán kezeléseket nyújtunk — magabiztosságot és nyugalmat adunk. Bízza magát szakértő csapatunkra, és távozzon úgy, hogy igazán önmagának érzi magát.',
    image: {
      src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80',
      alt: 'Elegáns szépségszalon belső tere',
    },
  },

  services: {
    tagline: 'Szolgáltatások',
    title: 'Amiben kényeztetjük Önt',
    subtitle: 'Minden kezelést tapasztalt szakembereink végeznek, kizárólag prémium termékekkel.',
    items: [
      {
        title: 'Hajvágás',
        description: 'Precíz, arcformához igazított fazonok, hogy frizurája minden nap magától tökéletesen álljon.',
        icon: 'tabler:scissors',
      },
      {
        title: 'Hajfestés',
        description: 'Élénk, tartós színek és lágy melírok prémium festékekkel, a haj egészségének megőrzésével.',
        icon: 'tabler:brush',
      },
      {
        title: 'Manikűr',
        description: 'Ápolt kezek és kifogástalan körmök — a klasszikus manikűrtől a tartós gél-lakkozásig.',
        icon: 'tabler:sparkles',
      },
      {
        title: 'Arckezelés',
        description: 'Bőrtípusra szabott kezelések, amelyek felfrissítik, hidratálják és ragyogóvá varázsolják bőrét.',
        icon: 'tabler:mood-smile',
      },
      {
        title: 'Sminktetoválás',
        description:
          'Természetes hatású szemöldök-, szem- és ajaktetoválás, hogy reggelente is kifogástalanul nézzen ki.',
        icon: 'tabler:pencil',
      },
    ] satisfies ServiceItem[],
  },

  gallery: {
    heading: 'Munkáink',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80',
        alt: 'Frissen szárított, fényes haj a szalonban',
      },
      {
        src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80',
        alt: 'Vendég kezelés közben, pihenés',
      },
      {
        src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80',
        alt: 'Manikűr lágy, natúr lakkal',
      },
      {
        src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80',
        alt: 'Világos, modern fodrász munkaállomások',
      },
      {
        src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80',
        alt: 'Sminkelés közeli részlete',
      },
      {
        src: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=900&q=80',
        alt: 'Elegáns feltűzött frizura részlete',
      },
    ] satisfies GalleryImage[],
  },

  about: {
    tagline: 'Rólunk',
    title: 'A szépség, otthonos eleganciával',
    content:
      'A Lumen Szépségszalon küldetése, hogy a szépségápolás luxusát személyessé és bensőségessé tegye. Elegáns, nyugodt szalonunkban tapasztalt szakemberek gondoskodnak Önről, kizárólag prémium termékekkel dolgozunk, és minden vendégünket egyéni igényei szerint kényeztetünk. Nálunk a kikapcsolódás és a megújulás kéz a kézben jár.',
    image: {
      src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80',
      alt: 'A Lumen Szépségszalon elegáns, világos belső tere',
    },
    highlights: [
      'Több mint 10 év szakmai tapasztalat',
      'Kizárólag prémium, bőrbarát termékek',
      'Személyre szabott tanácsadás minden vendégnek',
    ],
  },

  testimonials: {
    tagline: 'Vélemények',
    title: 'Amit vendégeink mondanak',
    items: [
      {
        title: 'Életem legjobb hajfestése',
        testimonial:
          'A balayage festés után alig ismertem magamra — a színátmenet gyönyörűen természetes lett, a hajam pedig a kezelés óta is puha és fényes. A fodrászom pontosan megértette, mit szeretnék. Azóta minden barátnőmnek a Lument ajánlom!',
        name: 'Kovács Anna',
        job: 'Visszatérő vendég',
      },
      {
        title: 'Végre magabiztos szemöldök',
        testimonial:
          'A szálazott szemöldök-sminktetoválás teljesen természetes lett, reggelente már nincs szükségem semmilyen ceruzára. Csodásan kényeztető, mégis profi élmény volt.',
        name: 'Tóth Eszter',
        job: 'Vendég',
      },
      {
        title: 'Nyugalom és ragyogás',
        testimonial:
          'Az arckezelés után a bőröm láthatóan kisimult és üde lett. A szalon hangulata pedig olyan, hogy az ember csak nehezen lép ki az ajtón.',
        name: 'Nagy Réka',
        job: 'Vendég',
      },
    ] satisfies TestimonialItem[],
  },

  pricing: {
    tagline: 'Áraink',
    title: 'Válassza ki a kényeztetését',
    subtitle: 'Átlátható csomagjaink minden alkalomra — a gyors frissítéstől a teljes körű megújulásig.',
    currency: '',
    packages: [
      {
        title: 'Alap',
        subtitle: 'Klasszikus kényeztetés',
        price: '8 000',
        period: 'Ft / alkalomtól',
        items: ['Mosás és hajvágás', 'Szakértői hajformázás', 'Személyes tanácsadás'],
      },
      {
        title: 'Prémium',
        subtitle: 'A legnépszerűbb választás',
        price: '18 000',
        period: 'Ft / alkalomtól',
        items: ['Hajvágás és hajfestés', 'Tápláló hajpakolás', 'Klasszikus manikűr'],
        highlighted: true,
        ribbonTitle: 'Népszerű',
      },
      {
        title: 'Lumen Luxus',
        subtitle: 'Teljes körű megújulás',
        price: '32 000',
        period: 'Ft / alkalomtól',
        items: ['Teljes haj- és arckezelés', 'Sminktetoválás konzultáció', 'VIP kiszolgálás pezsgővel'],
      },
    ] satisfies PricingPackage[],
  },

  contactSection: {
    tagline: 'Kapcsolat',
    title: 'Foglaljon időpontot',
    subtitle: 'Kérdése van, vagy szeretne időpontot foglalni? Töltse ki az űrlapot, és hamarosan jelentkezünk.',
    note: 'Válaszunkra általában 24 órán belül számíthat.',
    button: 'Üzenet küldése',
  },

  nav: {
    links: [
      { text: 'Szolgáltatások', href: '#services' },
      { text: 'Galéria', href: '#gallery' },
      { text: 'Rólunk', href: '#about' },
      { text: 'Vélemények', href: '#testimonials' },
      { text: 'Árak', href: '#pricing' },
      { text: 'Kapcsolat', href: '#contact' },
    ] satisfies NavLink[],
  },

  seo: {
    title: 'Lumen Szépségszalon — Prémium szépségszalon Budapest belvárosában',
    description:
      'Hajvágás, hajfestés, manikűr, arckezelés és sminktetoválás a legmagasabb színvonalon, Budapest szívében. Foglaljon időpontot a Lumen Szépségszalonba még ma!',
  },
};

/**
 * schema.org LocalBusiness (BeautySalon) structured data for rich results.
 */
export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  '@id': 'https://lumenszepsegszalon.hu/#business',
  name: client.name,
  description: client.description,
  url: 'https://lumenszepsegszalon.hu',
  image: client.hero.image.src,
  telephone: client.contact.phone,
  email: client.contact.email,
  priceRange: '$$',
  currenciesAccepted: 'HUF',
  address: {
    '@type': 'PostalAddress',
    streetAddress: client.contact.street,
    addressLocality: client.contact.city,
    postalCode: client.contact.postalCode,
    addressCountry: client.contact.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 47.4925,
    longitude: 19.0513,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '14:00',
    },
  ],
  sameAs: ['https://www.instagram.com/', 'https://www.facebook.com/'],
};

export default client;
