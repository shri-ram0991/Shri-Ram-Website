export interface NavItem {
  href: string;
  labelHi: string;
  labelEn: string;
}

export const primaryNavItems: NavItem[] = [
  { href: '/', labelHi: 'मुख्य पृष्ठ', labelEn: 'Home' },
  { href: '/about', labelHi: 'हमारे बारे में', labelEn: 'About Us' },
  { href: '/our-work', labelHi: 'हमारे कार्य', labelEn: 'Our Work' },
  { href: '/gallery', labelHi: 'गैलरी', labelEn: 'Gallery' },
  { href: '/contact', labelHi: 'संपर्क करें', labelEn: 'Contact Us' },
];

export const footerNavItems: NavItem[] = [
  ...primaryNavItems,
  { href: '/donation', labelHi: 'सहयोग / दान', labelEn: 'Donation' },
];

export const legalNavItems: NavItem[] = [
  {
    href: '/privacy-policy',
    labelHi: 'गोपनीयता नीति',
    labelEn: 'Privacy Policy',
  },
  {
    href: '/terms',
    labelHi: 'नियम एवं शर्तें',
    labelEn: 'Terms & Conditions',
  },
];
