export interface AshramRule {
  number: number;
  titleHi: string;
  titleEn: string;
  summaryHi: string;
  summaryEn: string;
  pointsHi: string[];
  pointsEn: string[];
}

export interface RulePart {
  id: string;
  partLabelHi: string;
  partLabelEn: string;
  rangeLabelHi: string;
  rangeLabelEn: string;
  rules: AshramRule[];
}

export const ashramRuleParts: RulePart[] = [
  {
    id: 'part-1',
    partLabelHi: 'भाग 1: संस्था, प्रबंध समिति एवं सदस्यता',
    partLabelEn: 'Part 1: Organization, Management Committee & Membership',
    rangeLabelHi: 'नियम 1–6',
    rangeLabelEn: 'Rules 1–6',
    rules: [
      {
        number: 1,
        titleHi: 'नाम व पता',
        titleEn: 'Name and Address',
        summaryHi:
          'संस्था का आधिकारिक नाम "श्री राम वृद्ध आश्रय धाम, वृद्धाश्रम" (वरिष्ठ नागरिक गृह) होगा तथा इसका कार्यक्षेत्र और मुख्य पता हल्द्वानी, जिला नैनीताल, उत्तराखंड होगा।',
        summaryEn:
          'The official name of the institution is "Shri Ram Vridh Ashray Dham Vridh Ashram" (Varisht Nagrik Grah), located at Ramri Ansingh, Sateh Poor, Near Growmore Nursery, Haldwani, District Nainital, Uttarakhand, India.',
        pointsHi: [
          'संस्था का नाम: श्री राम वृद्ध आश्रय धाम, वृद्धाश्रम (वरिष्ठ नागरिक गृह)।',
          'पता: रामड़ी आनसिंह, सतेह पुर, ग्रोमोर नर्सरी के पास, हल्द्वानी, जिला नैनीताल, उत्तराखंड।',
          'यह एक गैर-लाभकारी सामाजिक सेवा संस्था के रूप में संचालित होगी।',
        ],
        pointsEn: [
          'Official Name: Shri Ram Vridh Ashray Dham Vridh Ashram (Senior Citizen Home).',
          'Address: Ramri Ansingh, Sateh Poor, Near Growmore Nursery, Haldwani, District Nainital, Uttarakhand, India.',
          'Operated strictly as a charitable social welfare institution.',
        ],
      },
      {
        number: 2,
        titleHi: 'उद्देश्य',
        titleEn: 'Objectives',
        summaryHi:
          'निराश्रित, असहाय, निर्धन एवं एकाकी वरिष्ठ नागरिकों को सुरक्षित आश्रय, पौष्टिक भोजन, वस्त्र, स्वास्थ्य देखभाल तथा सम्मानजनक व प्रेमपूर्ण पारिवारिक वातावरण प्रदान करना।',
        summaryEn:
          'To provide safe shelter, nutritious food, clothing, healthcare assistance, and a respectful, family-like environment to destitute, helpless, needy, and lonely senior citizens.',
        pointsHi: [
          'निराश्रित एवं असहाय वृद्धजनों को सुरक्षित आवास एवं भोजन की व्यवस्था।',
          'नियमित स्वास्थ्य जांच, दवाइयों एवं प्राथमिक चिकित्सा में सहयोग।',
          'वृद्धजनों के मानसिक व आध्यात्मिक कल्याण हेतु सत्संग, भजन एवं सामाजिक गतिविधियां।',
          'समाज में वरिष्ठ नागरिकों के सम्मान एवं सेवा भावना को बढ़ावा देना।',
        ],
        pointsEn: [
          'Provide safe accommodation and regular meals to destitute and needy elderly persons.',
          'Support routine medical checkups, medicines, and necessary healthcare services.',
          'Conduct spiritual and social activities for emotional peace and community belonging.',
          'Promote dignity, respect, and social responsibility toward senior citizens.',
        ],
      },
      {
        number: 3,
        titleHi: 'प्रबंध समिति',
        titleEn: 'Management Committee',
        summaryHi:
          'आश्रम के सुचारू संचालन के लिए सात (7) सदस्यीय प्रबंध समिति होगी, जिसका कार्यकाल तीन (3) वर्ष का होगा और जिसकी मासिक बैठक प्रत्येक माह के प्रथम रविवार को आयोजित की जाएगी।',
        summaryEn:
          'The Ashram is governed by a seven-member (7) Management Committee with a three-year (3) tenure. Regular monthly meetings are held on the first Sunday of every month.',
        pointsHi: [
          'प्रबंध समिति में कुल सात (7) सदस्य होंगे।',
          'प्रबंध समिति का कार्यकाल तीन (3) वर्ष का होगा।',
          'प्रत्येक माह के प्रथम रविवार को समिति की नियमित मासिक बैठक आयोजित की जाएगी।',
          'आश्रम के संचालन, नीतिगत निर्णयों एवं व्यवस्थाओं की समीक्षा समिति द्वारा की जाएगी।',
        ],
        pointsEn: [
          'The Management Committee comprises seven (7) members.',
          'The committee tenure is three (3) years.',
          'Monthly committee meetings are held on the first Sunday of every month.',
          'The committee oversees policy decisions, resident welfare, and operational governance.',
        ],
      },
      {
        number: 4,
        titleHi: 'अध्यक्ष',
        titleEn: 'Chairperson',
        summaryHi:
          'अध्यक्ष संस्था की प्रमुख होंगी तथा आश्रम की समस्त व्यवस्थाओं, बैठकों की अध्यक्षता और वरिष्ठ नागरिकों के कल्याणकारी कार्यों का मार्गदर्शन व निरीक्षण करेंगी।',
        summaryEn:
          'The Chairperson serves as the head of the organization, presiding over meetings and supervising all Ashram operations and resident care arrangements.',
        pointsHi: [
          'संस्था की बैठकों की अध्यक्षता करना तथा निर्णयों का उचित क्रियान्वयन सुनिश्चित करना।',
          'आश्रम के निवासियों के भोजन, आवास, स्वास्थ्य एवं सुरक्षा व्यवस्था की निगरानी करना।',
          'आश्रम का प्रतिनिधित्व करना एवं सेवा कार्यों में समाज के सहयोग का समन्वय करना।',
        ],
        pointsEn: [
          'Presides over committee meetings and ensures proper execution of resolutions.',
          'Supervises accommodation, nutrition, healthcare, and safety of all residents.',
          'Represents the Ashram and coordinates community support for elder care.',
        ],
      },
      {
        number: 5,
        titleHi: 'सचिव व कोषाध्यक्ष',
        titleEn: 'Secretary and Treasurer',
        summaryHi:
          'सचिव आश्रम के अभिलेख, पत्राचार व कार्यवृत्त का संधारण करेंगे तथा कोषाध्यक्ष आय-व्यय, दान रसीदों एवं वित्तीय लेखों का पारदर्शी प्रबंधन करेंगे।',
        summaryEn:
          'The Secretary maintains institutional records, correspondence, and meeting minutes, while the Treasurer manages income, expenditure, donation records, and transparent financial accounts.',
        pointsHi: [
          'सचिव द्वारा बैठक सूचना, कार्यवृत्त, प्रवेश रजिस्टर एवं समस्त दस्तावेजों का संधारण।',
          'कोषाध्यक्ष द्वारा दान राशि, बैंक खाते और दैनिक व्यय का पूर्ण विवरण रखना।',
          'मासिक बैठक में आय-व्यय का विवरण प्रस्तुत करना तथा वार्षिक ऑडिट हेतु खाते तैयार रखना।',
        ],
        pointsEn: [
          'Secretary maintains meeting notices, minutes, admission registers, and official records.',
          'Treasurer maintains complete records of donations, bank accounts, and daily expenses.',
          'Presents financial statements in monthly meetings and prepares accounts for annual audit.',
        ],
      },
      {
        number: 6,
        titleHi: 'सदस्यता',
        titleEn: 'Membership',
        summaryHi:
          'संस्था के उद्देश्यों एवं नियमों से सहमत, सेवाभावी एवं समाज के प्रति उत्तरदायी व्यक्ति प्रबंध समिति की स्वीकृति से संस्था के सदस्य बन सकेंगे।',
        summaryEn:
          'Service-minded individuals who agree with the Ashram’s objectives and bylaws may become members upon approval by the Management Committee.',
        pointsHi: [
          'संस्था के नियमों एवं सेवा उद्देश्यों के प्रति निष्ठा अनिवार्य होगी।',
          'सदस्यता प्रदान करने या समाप्त करने का अधिकार प्रबंध समिति के पास सुरक्षित रहेगा।',
          'सदस्य आश्रम के सेवा कार्यों एवं बैठकों में रचनात्मक सहयोग प्रदान करेंगे।',
        ],
        pointsEn: [
          'Commitment to the Ashram’s charitable objectives and rules is mandatory.',
          'Admission or termination of membership rests with the Management Committee.',
          'Members actively support the Ashram’s service initiatives and governance.',
        ],
      },
    ],
  },
  {
    id: 'part-2',
    partLabelHi: 'भाग 2: प्रवेश, निवासी नियम, सेवाएं एवं कर्मचारी',
    partLabelEn: 'Part 2: Admission, Resident Conduct, Services & Staff',
    rangeLabelHi: 'नियम 7–10',
    rangeLabelEn: 'Rules 7–10',
    rules: [
      {
        number: 7,
        titleHi: 'प्रवेश नियम',
        titleEn: 'Admission Rules',
        summaryHi:
          'आश्रम में प्रवेश हेतु न्यूनतम आयु 60 वर्ष निर्धारित है। प्रवेश के समय आवश्यक पहचान पत्र एवं चिकित्सकीय दस्तावेज प्रस्तुत करना अनिवार्य होगा।',
        summaryEn:
          'The minimum age for admission is 60 years. Valid identity proof and required medical documents must be submitted at the time of admission.',
        pointsHi: [
          'प्रवेश के लिए आवेदक की न्यूनतम आयु 60 वर्ष या उससे अधिक होनी चाहिए।',
          'आधार कार्ड / वैध पहचान पत्र, पासपोर्ट साइज फोटो एवं आवश्यक चिकित्सकीय जांच दस्तावेज अनिवार्य हैं।',
          'निराश्रित, असहाय एवं जरूरतमंद वरिष्ठ नागरिकों को प्राथमिकता दी जाएगी।',
          'प्रवेश की अंतिम स्वीकृति प्रबंध समिति के सत्यापन के उपरांत प्रदान की जाएगी।',
        ],
        pointsEn: [
          'Minimum age requirement for admission is 60 years or above.',
          'Valid identity proof (such as Aadhaar card), photographs, and necessary medical documents are required.',
          'Priority is given to destitute, helpless, and needy senior citizens.',
          'Final admission approval is granted following verification by the Management Committee.',
        ],
      },
      {
        number: 8,
        titleHi: 'निवासियों के नियम',
        titleEn: 'Resident Rules',
        summaryHi:
          'आश्रम में निवास करने वाले सभी वरिष्ठ नागरिक दैनिक दिनचर्या, निर्धारित भोजन समय, स्वच्छता एवं आपसी सद्भाव व अनुशासन का पालन करेंगे।',
        summaryEn:
          'All residents follow the Ashram’s daily routine, scheduled meal timings, cleanliness standards, and peaceful mutual harmony.',
        pointsHi: [
          'दैनिक दिनचर्या एवं निर्धारित भोजन समय का नियमित पालन करना।',
          'आश्रम परिसर में स्वच्छता, शांति एवं पारिवारिक सौहार्द बनाए रखना।',
          'किसी भी प्रकार के नशीले पदार्थों या अशोभनीय व्यवहार का पूर्णतः निषेध।',
          'बाहर जाने या परिजनों से मिलने हेतु आश्रम प्रबंधन को पूर्व सूचना देना आवश्यक होगा।',
        ],
        pointsEn: [
          'Observe the Ashram’s daily routine and scheduled meal timings.',
          'Maintain cleanliness, peace, and respectful family-like harmony within the premises.',
          'Strict prohibition of intoxicants or disruptive conduct inside the Ashram.',
          'Prior intimation to Ashram management is required before stepping out or hosting visitors.',
        ],
      },
      {
        number: 9,
        titleHi: 'सेवाएं',
        titleEn: 'Services',
        summaryHi:
          'आश्रम द्वारा निवासियों को सुरक्षित आवास, निःशुल्क सात्विक भोजन, वस्त्र व दैनिक आवश्यकताएं, स्वास्थ्य जांच, दवा सहायता और आध्यात्मिक-सामाजिक गतिविधियां उपलब्ध कराई जाती हैं।',
        summaryEn:
          'The Ashram provides safe accommodation, free satvik meals, clothing and daily essentials, health checkups, medicine support, and spiritual and social activities.',
        pointsHi: [
          'स्वच्छ एवं सुरक्षित आवास सुविधा।',
          'नियमित एवं निःशुल्क सात्विक भोजन।',
          'मौसम के अनुसार वस्त्र एवं दैनिक उपयोग की आवश्यक वस्तुएं।',
          'स्वास्थ्य जांच, दवाइयां एवं आवश्यकतानुसार चिकित्सा सहायता।',
          'प्रातः-सायं प्रार्थना, भजन-सत्संग एवं सकारात्मक सामाजिक गतिविधियां।',
        ],
        pointsEn: [
          'Clean and secure residential accommodation.',
          'Regular, nutritious free vegetarian meals.',
          'Seasonal clothing and essential daily-use items.',
          'Health checkups, medicines, and necessary medical assistance.',
          'Daily prayer, devotional satsang, and uplifting social engagement.',
        ],
      },
      {
        number: 10,
        titleHi: 'कर्मचारी',
        titleEn: 'Staff',
        summaryHi:
          'आश्रम में देखभाल, भोजन एवं स्वच्छता कार्यों हेतु नियुक्त कर्मचारियों से वृद्धजनों के प्रति अत्यंत विनम्र, सेवाभावी एवं उत्तरदायी आचरण की अपेक्षा की जाती है।',
        summaryEn:
          'Staff appointed for care, kitchen, and upkeep duties are expected to serve senior residents with utmost politeness, compassion, and responsibility.',
        pointsHi: [
          'कर्मचारियों की नियुक्ति एवं कार्य विभाजन प्रबंध समिति द्वारा किया जाएगा।',
          'प्रत्येक कर्मचारी का कर्तव्य होगा कि वह सभी वरिष्ठ नागरिकों के साथ सम्मानपूर्वक व्यवहार करे।',
          'कर्तव्य में लापरवाही या अनुशासनहीनता पर प्रबंध समिति आवश्यक कार्यवाही कर सकेगी।',
        ],
        pointsEn: [
          'Staff appointments and responsibilities are assigned by the Management Committee.',
          'Every staff member must treat senior residents with dignity, patience, and respect.',
          'The Management Committee holds authority to address negligence or misconduct.',
        ],
      },
    ],
  },
  {
    id: 'part-3',
    partLabelHi: 'भाग 3: वित्त, अनुशासन, संशोधन एवं विघटन',
    partLabelEn: 'Part 3: Finance, Discipline, Amendments & Dissolution',
    rangeLabelHi: 'नियम 11–14',
    rangeLabelEn: 'Rules 11–14',
    rules: [
      {
        number: 11,
        titleHi: 'दान व वित्त',
        titleEn: 'Donations and Finance',
        summaryHi:
          'आश्रम को प्राप्त सभी दान एवं सहयोग राशि का उपयोग केवल वृद्धजनों के कल्याण हेतु किया जाएगा। वित्तीय पारदर्शिता एवं वार्षिक ऑडिट अनिवार्य रूप से सुनिश्चित किया जाएगा।',
        summaryEn:
          'All donations and contributions are utilized strictly for elderly welfare, maintaining full financial transparency and mandatory annual audit.',
        pointsHi: [
          'संस्था का बैंक खाता आधिकारिक नाम से संचालित होगा तथा समस्त लेन-देन का अभिलेख सुरक्षित रहेगा।',
          'प्राप्त दान एवं व्यय में पूर्ण वित्तीय पारदर्शिता रखी जाएगी।',
          'प्रत्येक वित्तीय वर्ष के अंत में खातों का वार्षिक ऑडिट कराया जाएगा।',
          'दान राशि का उपयोग केवल आश्रम के उद्देश्यों एवं निवासियों की सेवा में ही किया जाएगा।',
        ],
        pointsEn: [
          'The Ashram bank account is operated under the official institutional name with complete record-keeping.',
          'Complete financial transparency is maintained for all incoming donations and expenditures.',
          'Annual audit of accounts is conducted at the close of every financial year.',
          'Funds are utilized strictly for resident welfare and Ashram objectives.',
        ],
      },
      {
        number: 12,
        titleHi: 'अनुशासन',
        titleEn: 'Discipline',
        summaryHi:
          'आश्रम की गरिमा, शांति एवं सुरक्षा बनाए रखने हेतु सभी सदस्यों, कर्मचारियों एवं निवासियों के लिए अनुशासन का पालन अनिवार्य है।',
        summaryEn:
          'Adherence to discipline is mandatory for all members, staff, and residents to preserve the Ashram’s dignity, peace, and safety.',
        pointsHi: [
          'संस्था के नियमों का उल्लंघन करने पर प्रबंध समिति को चेतावनी देने या उचित निर्णय लेने का अधिकार होगा।',
          'किसी भी समस्या या शिकायत का समाधान प्रबंध समिति द्वारा संवाद एवं निष्पक्षता से किया जाएगा।',
          'संस्था की छवि और वरिष्ठ नागरिकों की सुरक्षा सर्वोपरि होगी।',
        ],
        pointsEn: [
          'The Management Committee has authority to issue warnings or take appropriate action upon violation of rules.',
          'Grievances and disputes are resolved fairly through committee review and dialogue.',
          'The dignity of the institution and safety of senior residents remain paramount.',
        ],
      },
      {
        number: 13,
        titleHi: 'संशोधन',
        titleEn: 'Amendments',
        summaryHi:
          'आश्रम के नियमों एवं उपविधि में किसी भी प्रकार का संशोधन केवल प्रबंध समिति की बैठक में दो-तिहाई (2/3) बहुमत की स्वीकृति से ही किया जा सकेगा।',
        summaryEn:
          'Any amendment to the Ashram’s rules and bylaws requires approval by a two-thirds (2/3) majority of the Management Committee.',
        pointsHi: [
          'संशोधन प्रस्ताव बैठक से पूर्व सदस्यों के समक्ष विचारार्थ प्रस्तुत किया जाएगा।',
          'नियमों में परिवर्तन हेतु उपस्थित एवं मतदान करने वाले सदस्यों का दो-तिहाई (2/3) बहुमत अनिवार्य होगा।',
          'कोई भी संशोधन संस्था के मूल सेवा उद्देश्यों के प्रतिकूल नहीं होगा।',
        ],
        pointsEn: [
          'Proposed amendments must be tabled before committee members prior to deliberation.',
          'A two-thirds (2/3) majority is mandatory to adopt any rule amendment.',
          'No amendment may contradict the core charitable objectives of the Ashram.',
        ],
      },
      {
        number: 14,
        titleHi: 'विघटन',
        titleEn: 'Dissolution',
        summaryHi:
          'किसी अपरिहार्य परिस्थिति में संस्था के विघटन की स्थिति उत्पन्न होने पर, दायित्वों के निस्तारण के पश्चात शेष संपत्ति समान सामाजिक उद्देश्य वाली किसी संस्था को हस्तांतरित की जाएगी।',
        summaryEn:
          'In the unforeseen event of dissolution, after settling all liabilities, any remaining assets shall be transferred to another charitable organization with similar social welfare objectives.',
        pointsHi: [
          'संस्था के विघटन का निर्णय निर्धारित विधिक प्रक्रिया एवं विशेष बहुमत से ही लिया जा सकेगा।',
          'समस्त देनदारियों के भुगतान के पश्चात शेष संपत्ति किसी सदस्य में वितरित नहीं की जाएगी।',
          'शेष संपत्ति समान सेवा उद्देश्य रखने वाली पंजीकृत सामाजिक संस्था को हस्तांतरित की जाएगी।',
        ],
        pointsEn: [
          'Dissolution may only occur through due legal procedure and special committee resolution.',
          'No remaining assets may ever be distributed among committee members or individuals.',
          'Net remaining assets must be transferred to a charitable institution with similar welfare objectives.',
        ],
      },
    ],
  },
];
