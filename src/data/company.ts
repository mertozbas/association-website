export const company = {
  name: 'Association of Companies',
  fullName: 'Associaon of Companies Mobilya Gıda Tekstil Sanayi ve Ticaret Limited Şirketi',
  tagline: {
    tr: 'Vizyondan Gerçekliğe',
    en: 'From Vision to Reality',
    nl: 'Van Visie naar Werkelijkheid',
  },
  address: {
    street: 'Esentepe Mah. 61-28. Sk. No: 13',
    detail: 'İç Kapı No: 2',
    district: 'Merkez',
    city: 'Sivas',
    country: {
      tr: 'Türkiye',
      en: 'Turkey',
      nl: 'Turkije',
    },
    full: 'Esentepe Mah. 61-28. Sk. No: 13 İç Kapı No: 2 Merkez/Sivas',
  },
  taxId: '0911201947',
  taxOffice: 'Site Vergi Dairesi',
  founded: '2022',
  foundedDate: '03.02.2022',
  phone: '+90 541 176 80 58',
  phoneNL: '+31 6 57046154',
  email: 'info@associationofcompanies.net',
  ceo: {
    name: 'Erhan ALICI',
    title: {
      tr: 'CEO',
      en: 'CEO',
      nl: 'CEO',
    },
  },
};

export const stats = [
  {
    value: 2022,
    suffix: { tr: "'den beri", en: 'since', nl: 'sinds' },
    label: { tr: 'Kuruluş', en: 'Established', nl: 'Opgericht' },
    isYear: true,
  },
  {
    value: 7,
    suffix: { tr: '+', en: '+', nl: '+' },
    label: { tr: 'Faaliyet Alanı', en: 'Business Sectors', nl: 'Bedrijfssectoren' },
  },
  {
    value: 3,
    suffix: { tr: '', en: '', nl: '' },
    label: { tr: 'Ülkede Faaliyet', en: 'Countries Active', nl: 'Actieve Landen' },
  },
  {
    value: 100,
    suffix: { tr: '+', en: '+', nl: '+' },
    label: { tr: 'İş Ortağı', en: 'Business Partners', nl: 'Zakenpartners' },
  },
];

export const values = [
  {
    icon: 'shield',
    title: { tr: 'Güvenilirlik', en: 'Reliability', nl: 'Betrouwbaarheid' },
    description: {
      tr: 'Her iş ilişkisinde şeffaflık ve güven ilkesiyle hareket ederiz.',
      en: 'We act with transparency and trust in every business relationship.',
      nl: 'Wij handelen met transparantie en vertrouwen in elke zakelijke relatie.',
    },
  },
  {
    icon: 'globe',
    title: { tr: 'Küresel Ağ', en: 'Global Network', nl: 'Wereldwijd Netwerk' },
    description: {
      tr: 'Uluslararası ticaret ağımızla dünya genelinde güçlü bağlantılar kurarız.',
      en: 'We build strong connections worldwide through our international trade network.',
      nl: 'Wij bouwen sterke verbindingen wereldwijd via ons internationale handelsnetwerk.',
    },
  },
  {
    icon: 'target',
    title: { tr: 'Uzmanlık', en: 'Expertise', nl: 'Expertise' },
    description: {
      tr: 'Sektör deneyimimiz ve uzman kadromuzla en iyi çözümleri sunarız.',
      en: 'We deliver the best solutions with our industry experience and expert team.',
      nl: 'Wij leveren de beste oplossingen met onze branche-ervaring en ons expertteam.',
    },
  },
  {
    icon: 'leaf',
    title: { tr: 'Sürdürülebilirlik', en: 'Sustainability', nl: 'Duurzaamheid' },
    description: {
      tr: 'Çevreye duyarlı ve sürdürülebilir iş modelleri ile geleceği inşa ederiz.',
      en: 'We build the future with environmentally conscious and sustainable business models.',
      nl: 'Wij bouwen de toekomst met milieubewuste en duurzame bedrijfsmodellen.',
    },
  },
];
