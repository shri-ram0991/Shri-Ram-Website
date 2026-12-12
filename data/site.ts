export type Locale = 'hi' | 'en';

export const siteConfig = {
  organization: {
    nameEn: 'Shri Ram Vridh Ashray Dham Vridh Ashram',
    nameHi: 'श्री राम वृद्ध आश्रय धाम, वृद्धाश्रम',
    shortNameEn: 'Shri Ram Vridh Ashray Dham',
    shortNameHi: 'श्री राम वृद्ध आश्रय धाम',
    categoryEn: 'Varisht Nagrik Grah (Senior Citizen Home)',
    categoryHi: 'वरिष्ठ नागरिक गृह',
  },
  chairperson: {
    nameEn: 'Meenakshi Joshi',
    nameHi: 'मीनाक्षी जोशी',
    designationEn: 'Chairperson',
    designationHi: 'अध्यक्ष',
    /**
     * Place the official Chairperson photograph at:
     * public/images/chairperson/meenakshi-joshi.jpg
     * When present, set `hasPhoto: true` below to display it automatically.
     */
    photoPath: '/images/chairperson/meenakshi-joshi.jpg',
    hasPhoto: true,
  },
  /**
   * Configurable address block.
   * Local spelling and exact Google Maps coordinates can be updated here centrally.
   */
  address: {
    line1En: 'Ramri Ansingh, Sateh Poor, Near Growmore Nursery',
    line2En: 'Haldwani, District Nainital, Uttarakhand, India',
    fullEn:
      'Ramri Ansingh, Sateh Poor, Near Growmore Nursery, Haldwani, District Nainital, Uttarakhand, India',
    line1Hi: 'रामड़ी आनसिंह, सतेह पुर, ग्रोमोर नर्सरी के पास',
    line2Hi: 'हल्द्वानी, जिला नैनीताल, उत्तराखंड, भारत',
    fullHi:
      'रामड़ी आनसिंह, सतेह पुर, ग्रोमोर नर्सरी के पास, हल्द्वानी, जिला नैनीताल, उत्तराखंड, भारत',
    city: 'Haldwani',
    district: 'Nainital',
    state: 'Uttarakhand',
    country: 'India',
    mapSearchQuery:
      'Ramri Ansingh, Near Growmore Nursery, Haldwani, Nainital, Uttarakhand, India',
    addressVerificationNoteEn:
      'Please contact us by phone or WhatsApp before visiting for exact local landmark directions.',
    addressVerificationNoteHi:
      'आश्रम पधारने से पूर्व सटीक मार्ग और लोकेशन की जानकारी के लिए कृपया फोन या व्हाट्सएप पर संपर्क करें।',
  },
  contacts: {
    phones: [
      {
        raw: '8445799229',
        formatted: '+91 84457 99229',
        telHref: 'tel:+918445799229',
        labelHi: 'प्रमुख संपर्क एवं व्हाट्सएप',
        labelEn: 'Primary Contact & WhatsApp',
        isPrimaryWhatsApp: true,
      },
      {
        raw: '7351395629',
        formatted: '+91 73513 95629',
        telHref: 'tel:+917351395629',
        labelHi: 'आश्रम संपर्क सूत्र 2',
        labelEn: 'Ashram Contact Line 2',
        isPrimaryWhatsApp: false,
      },
      {
        raw: '7678258422',
        formatted: '+91 76782 58422',
        telHref: 'tel:+917678258422',
        labelHi: 'आश्रम संपर्क सूत्र 3',
        labelEn: 'Ashram Contact Line 3',
        isPrimaryWhatsApp: false,
      },
    ],
    whatsappNumber: '918445799229',
    whatsappDisplay: '+91 84457 99229',
    defaultWhatsAppMessage:
      'नमस्ते, मैं श्री राम वृद्ध आश्रय धाम, वृद्धाश्रम के बारे में अधिक जानकारी प्राप्त करना चाहता/चाहती हूं।',
    donationWhatsAppMessage:
      'नमस्ते, मैं श्री राम वृद्ध आश्रय धाम, वृद्धाश्रम में सहयोग एवं दान करना चाहता/चाहती हूं। कृपया मुझे दान प्रक्रिया की जानकारी दें।',
  },
  /**
   * Centralized verified bank transfer details.
   * Do NOT add unverified UPI IDs, QR codes, or tax exemption claims.
   */
  bankDetails: {
    accountHolderName: 'Shri RamVridh Ashray Dham Vridh Ashram',
    accountNumber: '45743752906',
    ifscCode: 'SBIN0062278',
  },
  seo: {
    title: 'Shri Ram Vridh Ashray Dham Vridh Ashram | Senior Citizen Home in Haldwani',
    description:
      'श्री राम वृद्ध आश्रय धाम, वृद्धाश्रम हल्द्वानी, उत्तराखंड में जरूरतमंद वरिष्ठ नागरिकों की सेवा, आश्रय, भोजन, चिकित्सा और सम्मानजनक जीवन के लिए समर्पित संस्था।',
    keywords: [
      'Old Age Home in Haldwani',
      'Vridh Ashram in Haldwani',
      'Senior Citizen Home in Uttarakhand',
      'वृद्धाश्रम हल्द्वानी',
      'वृद्ध आश्रम उत्तराखंड',
      'Senior Citizen Care Haldwani',
      'Shri Ram Vridh Ashray Dham',
    ],
  },
} as const;

export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message ?? siteConfig.contacts.defaultWhatsAppMessage
  );
  return `https://wa.me/${siteConfig.contacts.whatsappNumber}?text=${text}`;
}

export function getGoogleMapsEmbedUrl(query?: string): string {
  const q = encodeURIComponent(query ?? siteConfig.address.mapSearchQuery);
  return `https://maps.google.com/maps?q=${q}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}

export function getGoogleMapsDirectionsUrl(query?: string): string {
  const q = encodeURIComponent(query ?? siteConfig.address.mapSearchQuery);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}
