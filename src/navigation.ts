import { getPermalink } from './utils/permalinks';
import { client } from '~/config/client';

export const headerData = {
  links: client.nav.links.map(({ text, href }) => ({ text, href })),
  actions: [{ text: 'Időpontfoglalás', href: client.bookingUrl, target: '_blank', variant: 'primary' as const }],
};

export const footerData = {
  links: [
    {
      title: 'Szolgáltatások',
      links: [
        { text: 'Hajvágás', href: '#services' },
        { text: 'Hajfestés', href: '#services' },
        { text: 'Manikűr', href: '#services' },
        { text: 'Arckezelés', href: '#services' },
        { text: 'Sminktetoválás', href: '#services' },
      ],
    },
    {
      title: 'Szalon',
      links: [
        { text: 'Rólunk', href: '#about' },
        { text: 'Galéria', href: '#gallery' },
        { text: 'Vélemények', href: '#testimonials' },
        { text: 'Árak', href: '#pricing' },
        { text: 'Kapcsolat', href: '#contact' },
      ],
    },
    {
      title: 'Kapcsolat',
      links: [
        { text: client.contact.phone, href: `tel:${client.contact.phone.replace(/\s+/g, '')}` },
        { text: client.contact.email, href: `mailto:${client.contact.email}` },
        { text: `${client.contact.postalCode} ${client.contact.city}, ${client.contact.street}`, href: '#contact' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Általános Szerződési Feltételek', href: getPermalink('/terms') },
    { text: 'Adatvédelmi tájékoztató', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/' },
  ],
  footNote: `
    <span class="font-bold">${client.name}</span> · Minden jog fenntartva.
  `,
};
