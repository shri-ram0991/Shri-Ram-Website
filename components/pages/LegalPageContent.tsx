'use client';

import React from 'react';
import { siteConfig } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { PageHero } from '@/components/shared/PageHero';

interface LegalPageContentProps {
  type: 'privacy' | 'terms';
}

export function LegalPageContent({ type }: LegalPageContentProps) {
  const { isHindi, t } = useLanguage();

  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? t.legal.privacyTitle : t.legal.termsTitle;
  const subtitle = isPrivacy
    ? t.legal.privacySubtitle
    : t.legal.termsSubtitle;

  const privacySections = isHindi
    ? [
        {
          heading: '1. जानकारी का संग्रह',
          body: 'यह आधिकारिक वेबसाइट केवल सूचनात्मक उद्देश्य के लिए बनाई गई है। हम किसी स्वचालित सर्वर पर आगंतुकों का व्यक्तिगत डेटा संग्रहीत नहीं करते। संपर्क फॉर्म में भरी गई जानकारी केवल आपके ब्राउज़र में व्हाट्सएप संदेश तैयार करने के लिए उपयोग की जाती है।',
        },
        {
          heading: '2. भाषा प्राथमिकता (Local Storage)',
          body: 'आपकी चुनी गई भाषा (हिन्दी या English) को सुविधा हेतु आपके ब्राउज़र के लोकल स्टोरेज में सुरक्षित रखा जाता है।',
        },
        {
          heading: '3. बाहरी सेवाएं (व्हाट्सएप एवं गूगल मैप्स)',
          body: 'व्हाट्सएप या गूगल मैप्स के लिंक पर क्लिक करने पर आप संबंधित सेवा प्रदाता के मंच पर जाते हैं, जहाँ उनकी स्वयं की गोपनीयता नीति लागू होती है।',
        },
        {
          heading: '4. संपर्क',
          body: `गोपनीयता या सूचना से संबंधित किसी भी प्रश्न के लिए आप सीधे ${siteConfig.contacts.phones[0].formatted} पर संपर्क कर सकते हैं।`,
        },
      ]
    : [
        {
          heading: '1. Information Handling',
          body: 'This official website is an informational portal for Shri Ram Vridh Ashray Dham Vridh Ashram. We do not collect or store personal visitor records on an automated website server. Details entered in the contact form stay on your device to help prepare a direct WhatsApp message.',
        },
        {
          heading: '2. Language Preference',
          body: 'Your selected website language (Hindi or English) is saved locally in your browser storage solely for reading convenience.',
        },
        {
          heading: '3. External Services (WhatsApp & Google Maps)',
          body: 'Clicking WhatsApp or Google Maps links connects you to those external platforms, which are governed by their respective privacy policies.',
        },
        {
          heading: '4. Contact',
          body: `For any privacy or institutional queries, please reach out directly on ${siteConfig.contacts.phones[0].formatted}.`,
        },
      ];

  const termsSections = isHindi
    ? [
        {
          heading: '1. वेबसाइट का उद्देश्य',
          body: 'यह वेबसाइट श्री राम वृद्ध आश्रय धाम, वृद्धाश्रम (हल्द्वानी, उत्तराखंड) के उद्देश्यों, सेवाओं, नियमों एवं आधिकारिक संपर्क/दान विवरण की जानकारी प्रदान करती है।',
        },
        {
          heading: '2. प्रवेश एवं आश्रम नियम',
          body: 'आश्रम में प्रवेश केवल संस्था के आधिकारिक नियमों (न्यूनतम आयु 60 वर्ष, आवश्यक पहचान व चिकित्सकीय दस्तावेज और प्रबंध समिति की स्वीकृति) के अधीन होगा।',
        },
        {
          heading: '3. दान एवं बैंक हस्तांतरण',
          body: 'दान पूर्णतः स्वेच्छापूर्ण है। दानदाताओं से अनुरोध है कि वे केवल दान पृष्ठ पर दिए गए आधिकारिक बैंक खाते का उपयोग करें तथा हस्तांतरण के बाद पुष्टि हेतु आश्रम से संपर्क करें।',
        },
        {
          heading: '4. सामग्री एवं चित्र',
          body: 'वेबसाइट पर प्रदर्शित कुछ प्रतीकात्मक चित्र केवल सेवा क्षेत्रों को समझाने हेतु हैं और उन्हें स्पष्ट रूप से चिह्नित किया गया है। पता एवं संपर्क विवरण आवश्यकतानुसार संस्था द्वारा अद्यतन किए जा सकते हैं।',
        },
      ]
    : [
        {
          heading: '1. Purpose of This Website',
          body: 'This website provides official institutional information regarding the mission, services, bylaws, contact numbers, and bank donation details of Shri Ram Vridh Ashray Dham Vridh Ashram, Haldwani, Uttarakhand.',
        },
        {
          heading: '2. Admission & Ashram Bylaws',
          body: 'Admission to the Ashram is strictly governed by the institutional rules (minimum age of 60 years, required identity and medical documents, and verification by the Management Committee).',
        },
        {
          heading: '3. Voluntary Donations',
          body: 'All donations are purely voluntary. Donors are requested to use only the official bank details published on the Donation page and contact the Ashram afterward for confirmation.',
        },
        {
          heading: '4. Content & Visuals',
          body: 'Illustrative sample photographs used to depict service areas are transparently labeled. Address details and institutional content may be updated by Ashram administration as needed.',
        },
      ];

  const sections = isPrivacy ? privacySections : termsSections;

  return (
    <>
      <PageHero
        kicker={
          isHindi
            ? siteConfig.organization.nameHi
            : siteConfig.organization.nameEn
        }
        title={title}
        subtitle={subtitle}
      />

      <section className="bg-[#F9F4E8] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 rounded-2xl border border-[#B77A20]/20 bg-white p-6 shadow-xs sm:p-10">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-lg font-bold text-[#3E2B1D]">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#613D20] sm:text-base">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
