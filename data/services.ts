export type ServiceIconName =
  | 'Home'
  | 'Utensils'
  | 'Shirt'
  | 'Stethoscope'
  | 'Pill'
  | 'HeartHandshake'
  | 'ShieldCheck'
  | 'Sun';

export interface MissionItem {
  id: string;
  icon: ServiceIconName;
  titleHi: string;
  titleEn: string;
  descriptionHi: string;
  descriptionEn: string;
}

export interface ServiceItem {
  id: string;
  icon: ServiceIconName;
  titleHi: string;
  titleEn: string;
  descriptionHi: string;
  descriptionEn: string;
}

export interface WorkSectionItem {
  id: string;
  number: string;
  icon: ServiceIconName;
  titleHi: string;
  titleEn: string;
  subtitleHi: string;
  subtitleEn: string;
  descriptionHi: string;
  descriptionEn: string;
  highlightsHi: string[];
  highlightsEn: string[];
  imageSrc: string;
  imageAltHi: string;
  imageAltEn: string;
  isIllustrativeSample: boolean;
}

export const missionItems: MissionItem[] = [
  {
    id: 'shelter',
    icon: 'Home',
    titleHi: 'सुरक्षित आश्रय',
    titleEn: 'Safe Shelter',
    descriptionHi: 'वृद्धजनों को सुरक्षित एवं सम्मानजनक आवास उपलब्ध कराना।',
    descriptionEn:
      'Providing a safe, clean, and dignified residential shelter for elderly citizens in need.',
  },
  {
    id: 'nutrition',
    icon: 'Utensils',
    titleHi: 'भोजन एवं पोषण',
    titleEn: 'Food & Nutrition',
    descriptionHi:
      'जरूरतमंद वरिष्ठ नागरिकों को नियमित भोजन और आवश्यक सुविधाएं प्रदान करना।',
    descriptionEn:
      'Serving regular, freshly prepared nutritious meals and daily essentials to senior residents.',
  },
  {
    id: 'health',
    icon: 'Stethoscope',
    titleHi: 'स्वास्थ्य एवं चिकित्सा',
    titleEn: 'Health & Medical Care',
    descriptionHi:
      'चिकित्सा जांच, दवाइयों और आवश्यक स्वास्थ्य सेवाओं में सहायता करना।',
    descriptionEn:
      'Supporting regular health checkups, medicines, and timely medical care assistance.',
  },
  {
    id: 'love',
    icon: 'HeartHandshake',
    titleHi: 'प्रेम एवं सम्मान',
    titleEn: 'Love & Dignity',
    descriptionHi:
      'वृद्धजनों को अपनापन, सम्मान और परिवार जैसा वातावरण प्रदान करना।',
    descriptionEn:
      'Offering warmth, belonging, respect, and a caring family-like atmosphere every day.',
  },
];

export const ashramServices: ServiceItem[] = [
  {
    id: 'accommodation',
    icon: 'Home',
    titleHi: 'आवास सुविधा',
    titleEn: 'Residential Accommodation',
    descriptionHi:
      'निराश्रित एवं जरूरतमंद वरिष्ठ नागरिकों के लिए शांत, स्वच्छ और सुरक्षित रहने की व्यवस्था।',
    descriptionEn:
      'Peaceful, clean, and secure residential rooms for destitute and needy senior citizens.',
  },
  {
    id: 'free-meals',
    icon: 'Utensils',
    titleHi: 'निःशुल्क भोजन',
    titleEn: 'Free Nutritious Meals',
    descriptionHi:
      'वृद्धजनों के स्वास्थ्य के अनुकूल नियमित, ताजा एवं सात्विक निःशुल्क भोजन की व्यवस्था।',
    descriptionEn:
      'Regular, freshly cooked, age-appropriate satvik vegetarian meals provided free of cost.',
  },
  {
    id: 'clothing-essentials',
    icon: 'Shirt',
    titleHi: 'वस्त्र एवं दैनिक आवश्यकताएं',
    titleEn: 'Clothing & Daily Essentials',
    descriptionHi:
      'मौसम के अनुसार स्वच्छ वस्त्र, बिस्तर एवं दैनिक जीवन की आवश्यक सामग्री की उपलब्धता।',
    descriptionEn:
      'Seasonal clothing, bedding, and everyday personal essentials for comfortable living.',
  },
  {
    id: 'health-checkup',
    icon: 'Stethoscope',
    titleHi: 'स्वास्थ्य जांच',
    titleEn: 'Health Checkups',
    descriptionHi:
      'वरिष्ठ नागरिकों के स्वास्थ्य की नियमित देखरेख एवं प्राथमिक स्वास्थ्य जांच में सहयोग।',
    descriptionEn:
      'Periodic health monitoring and coordination for medical checkups of senior residents.',
  },
  {
    id: 'medicine-aid',
    icon: 'Pill',
    titleHi: 'दवा एवं चिकित्सा सहायता',
    titleEn: 'Medicine & Medical Aid',
    descriptionHi:
      'आवश्यक दवाइयों की व्यवस्था एवं चिकित्सकीय परामर्श हेतु सहयोग प्रदान करना।',
    descriptionEn:
      'Assistance with essential medicines and timely medical support as needed.',
  },
  {
    id: 'spiritual-social',
    icon: 'Sun',
    titleHi: 'आध्यात्मिक एवं सामाजिक गतिविधियां',
    titleEn: 'Spiritual & Social Activities',
    descriptionHi:
      'मानसिक शांति और अपनत्व के लिए प्रार्थना, भजन-सत्संग तथा सामूहिक संवाद कार्यक्रम।',
    descriptionEn:
      'Morning prayers, devotional bhajan-satsang, and positive social engagement for inner peace.',
  },
];

export const workSections: WorkSectionItem[] = [
  {
    id: 'elderly-accommodation',
    number: '01',
    icon: 'Home',
    titleHi: 'वृद्धजनों के लिए सुरक्षित आवास',
    titleEn: 'Elderly Accommodation',
    subtitleHi: 'सुरक्षा, स्वच्छता एवं शांत जीवन',
    subtitleEn: 'Safe, Clean & Peaceful Living',
    descriptionHi:
      'श्री राम वृद्ध आश्रय धाम का प्रथम संकल्प निराश्रित, एकाकी एवं जरूरतमंद वरिष्ठ नागरिकों को एक ऐसा सुरक्षित आश्रय देना है जहाँ वे निश्चिंतता और आत्मसम्मान के साथ निवास कर सकें।',
    descriptionEn:
      'Our primary commitment is to offer destitute, lonely, and needy senior citizens a peaceful, clean, and secure residential space where they live with dignity and peace of mind.',
    highlightsHi: [
      '60 वर्ष या उससे अधिक आयु के पात्र वरिष्ठ नागरिकों के लिए आवास',
      'स्वच्छ वातावरण एवं दैनिक देखरेख',
      'शांत और सुरक्षित परिसर व्यवस्था',
    ],
    highlightsEn: [
      'Accommodation for eligible senior citizens aged 60 and above',
      'Clean surroundings and attentive daily upkeep',
      'Calm, safe, and respectful residential environment',
    ],
    imageSrc: '/images/ashram/courtyard-home.jpg',
    imageAltHi: 'शांत आश्रम प्रांगण एवं आवास का प्रतीकात्मक दृश्य',
    imageAltEn: 'Illustrative view of a serene Ashram courtyard and living area',
    isIllustrativeSample: true,
  },
  {
    id: 'food-nutrition',
    number: '02',
    icon: 'Utensils',
    titleHi: 'भोजन एवं पोषण व्यवस्था',
    titleEn: 'Food and Nutrition',
    subtitleHi: 'नियमित, ताजा एवं सात्विक आहार',
    subtitleEn: 'Regular, Fresh & Satvik Meals',
    descriptionHi:
      'वरिष्ठ नागरिकों के स्वास्थ्य को ध्यान में रखते हुए आश्रम में निर्धारित समय पर स्वच्छ, सुपाच्य एवं पौष्टिक निःशुल्क भोजन की व्यवस्था की जाती है।',
    descriptionEn:
      'Keeping elder health at the center, the Ashram arranges regular, hygienic, easily digestible, and nutritious free vegetarian meals on a disciplined daily schedule.',
    highlightsHi: [
      'निर्धारित समय पर नियमित निःशुल्क भोजन',
      'स्वच्छता एवं ताजे सात्विक आहार पर विशेष ध्यान',
      'वरिष्ठ नागरिकों की सुविधानुसार आत्मीय सेवा',
    ],
    highlightsEn: [
      'Free regular meals served on fixed daily timings',
      'Focus on hygiene and freshly cooked vegetarian nutrition',
      'Served with warmth, respect, and personal care',
    ],
    imageSrc: '/images/ashram/meal-seva.jpg',
    imageAltHi: 'वृद्धजनों को भोजन परोसने का प्रतीकात्मक दृश्य',
    imageAltEn: 'Illustrative view of nutritious vegetarian meals being served to seniors',
    isIllustrativeSample: true,
  },
  {
    id: 'clothing-support',
    number: '03',
    icon: 'Shirt',
    titleHi: 'वस्त्र एवं दैनिक आवश्यकताओं में सहयोग',
    titleEn: 'Clothing Support',
    subtitleHi: 'मौसम अनुकूल वस्त्र एवं आवश्यक सामग्री',
    subtitleEn: 'Seasonal Clothing & Essentials',
    descriptionHi:
      'हल्द्वानी और उत्तराखंड के मौसम को ध्यान में रखते हुए जरूरतमंद निवासियों को स्वच्छ वस्त्र, ऊनी कपड़े, बिस्तर और दैनिक उपयोग की मूलभूत वस्तुएं उपलब्ध कराई जाती हैं।',
    descriptionEn:
      'Considering the seasonal climate of Haldwani and Uttarakhand, residents in need are supported with clean clothing, warm winter garments, bedding, and everyday personal essentials.',
    highlightsHi: [
      'गर्मी एवं सर्दी के मौसम के अनुरूप वस्त्र सहयोग',
      'स्वच्छ बिस्तर एवं दैनिक उपयोग की आवश्यक वस्तुएं',
      'सम्मान एवं गरिमा के साथ आवश्यकताओं की पूर्ति',
    ],
    highlightsEn: [
      'Seasonal attire including warm winter essentials',
      'Clean bedding and daily personal care items',
      'Fulfilled with dignity and thoughtful attention',
    ],
    imageSrc: '/images/ashram/hero-seniors.jpg',
    imageAltHi: 'वरिष्ठ नागरिकों के सहज व सम्मानजनक जीवन का प्रतीकात्मक दृश्य',
    imageAltEn: 'Illustrative view of senior citizens comfortably seated together',
    isIllustrativeSample: true,
  },
  {
    id: 'healthcare-medical',
    number: '04',
    icon: 'Stethoscope',
    titleHi: 'स्वास्थ्य एवं चिकित्सा सहायता',
    titleEn: 'Healthcare and Medical Assistance',
    subtitleHi: 'स्वास्थ्य जांच एवं दवा सहयोग',
    subtitleEn: 'Health Checkups & Medicine Support',
    descriptionHi:
      'बढ़ती उम्र के साथ स्वास्थ्य की निरंतर देखरेख अत्यंत आवश्यक होती है। आश्रम द्वारा निवासियों की नियमित स्वास्थ्य जांच, आवश्यक दवाइयों और प्राथमिक चिकित्सा में सहयोग किया जाता है।',
    descriptionEn:
      'Attentive health care is vital in senior years. The Ashram assists residents with periodic health checkups, essential medicines, and coordination for medical consultation whenever needed.',
    highlightsHi: [
      'नियमित स्वास्थ्य जांच में सहयोग',
      'आवश्यक दवाइयों एवं प्राथमिक देखभाल की व्यवस्था',
      'आवश्यकतानुसार चिकित्सकीय परामर्श हेतु समन्वय',
    ],
    highlightsEn: [
      'Assistance with periodic health checkups',
      'Support for essential medicines and primary care',
      'Coordination with doctors during medical needs',
    ],
    imageSrc: '/images/ashram/health-care.jpg',
    imageAltHi: 'वरिष्ठ नागरिक की स्वास्थ्य जांच का प्रतीकात्मक दृश्य',
    imageAltEn: 'Illustrative view of healthcare checkup for an elderly resident',
    isIllustrativeSample: true,
  },
  {
    id: 'daily-care-support',
    number: '05',
    icon: 'HeartHandshake',
    titleHi: 'दैनिक देखभाल एवं आत्मीय संबल',
    titleEn: 'Daily Care and Support',
    subtitleHi: 'परिवार जैसा अपनापन एवं सहारा',
    subtitleEn: 'Family-Like Warmth & Daily Assistance',
    descriptionHi:
      'भौतिक सुविधाओं के साथ-साथ बुजुर्गों को भावनात्मक सहारे, संवाद और आत्मीयता की सबसे अधिक आवश्यकता होती है। आश्रम में प्रत्येक निवासी के साथ परिवार के सदस्य जैसा सम्मानजनक व्यवहार किया जाता है।',
    descriptionEn:
      'Beyond shelter and meals, elders need companionship, attentive listening, and emotional warmth. Every resident at the Ashram is cared for with patience, respect, and family-like belonging.',
    highlightsHi: [
      'दैनिक दिनचर्या में विनम्र एवं संवेदनशील सहयोग',
      'एकाकीपन दूर करने हेतु पारिवारिक संवाद व साथ',
      'प्रबंध समिति एवं कर्मचारियों द्वारा निरंतर देखरेख',
    ],
    highlightsEn: [
      'Respectful assistance in everyday routines',
      'Warm companionship to ease loneliness',
      'Attentive supervision by staff and committee members',
    ],
    imageSrc: '/images/ashram/hero-seniors.jpg',
    imageAltHi: 'वरिष्ठ नागरिकों के आपसी संवाद एवं अपनत्व का प्रतीकात्मक दृश्य',
    imageAltEn: 'Illustrative view of elderly residents enjoying warm companionship',
    isIllustrativeSample: true,
  },
  {
    id: 'spiritual-social',
    number: '06',
    icon: 'Sun',
    titleHi: 'आध्यात्मिक एवं सामाजिक गतिविधियां',
    titleEn: 'Spiritual and Social Activities',
    subtitleHi: 'प्रार्थना, सत्संग एवं सकारात्मक वातावरण',
    subtitleEn: 'Prayer, Satsang & Community Harmony',
    descriptionHi:
      'जीवन के इस शांत पड़ाव में मानसिक सुकून और आध्यात्मिक जुड़ाव का विशेष महत्व है। आश्रम में प्रातः-सायं प्रार्थना, भजन-कीर्तन, सत्संग एवं पारंपरिक पर्वों का सौहार्दपूर्ण आयोजन किया जाता है।',
    descriptionEn:
      'Spiritual connection brings deep serenity in later years. The Ashram nurtures an uplifting atmosphere through daily prayers, devotional bhajan-satsang, and peaceful shared gatherings.',
    highlightsHi: [
      'दैनिक प्रार्थना एवं भजन-सत्संग',
      'त्योहारों एवं विशेष अवसरों पर सामूहिक सहभागिता',
      'मानसिक शांति, सकारात्मकता एवं सौहार्दपूर्ण परिवेश',
    ],
    highlightsEn: [
      'Daily prayers and devotional bhajan-satsang',
      'Warm shared observance of traditional festivals',
      'Calm, positive, and spiritually nourishing environment',
    ],
    imageSrc: '/images/ashram/spiritual-satsang.jpg',
    imageAltHi: 'आश्रम में प्रार्थना एवं भजन-सत्संग का प्रतीकात्मक दृश्य',
    imageAltEn: 'Illustrative view of senior citizens during morning prayer and satsang',
    isIllustrativeSample: true,
  },
];
