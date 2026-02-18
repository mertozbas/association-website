import type { Locale } from '../utils/constants';

export interface Service {
  id: string;
  icon: string;
  title: Record<Locale, string>;
  shortDesc: Record<Locale, string>;
  longDesc: Record<Locale, string>;
  features: Record<Locale, string[]>;
  image: {
    tr?: string;
    en?: string;
    nl?: string;
    shared?: string;
  };
}

export const services: Service[] = [
  {
    id: 'petrol-enerji',
    icon: 'fuel',
    title: {
      tr: 'Petrol ve Enerji Ticareti',
      en: 'Petroleum & Energy Trading',
      nl: 'Petroleum- en Energiehandel',
    },
    shortDesc: {
      tr: 'Uluslararası petrol ve enerji ürünleri tedarikinde güvenilir çözüm ortağınız.',
      en: 'Your reliable partner in international petroleum and energy product supply.',
      nl: 'Uw betrouwbare partner in de internationale levering van petroleum- en energieproducten.',
    },
    longDesc: {
      tr: 'Küresel enerji piyasalarında deneyimli kadromuzla ham petrol, rafine ürünler ve enerji emtialarının tedarik ve ticaretini gerçekleştiriyoruz. Güvenilir tedarik zincirleri ve rekabetçi fiyat politikamızla iş ortaklarımıza değer katıyoruz.',
      en: 'With our experienced team in global energy markets, we supply and trade crude oil, refined products and energy commodities. We add value to our partners through reliable supply chains and competitive pricing.',
      nl: 'Met ons ervaren team in wereldwijde energiemarkten leveren en verhandelen wij ruwe olie, geraffineerde producten en energiegrondstoffen. Wij voegen waarde toe aan onze partners door betrouwbare toeleveringsketens en concurrerende prijzen.',
    },
    features: {
      tr: ['Ham petrol tedarik ve ticareti', 'Rafine ürün lojistiği', 'Enerji emtia danışmanlığı', 'Küresel tedarik zinciri yönetimi'],
      en: ['Crude oil supply and trading', 'Refined product logistics', 'Energy commodity consulting', 'Global supply chain management'],
      nl: ['Levering en handel in ruwe olie', 'Logistiek van geraffineerde producten', 'Advies over energiegrondstoffen', 'Wereldwijd beheer van toeleveringsketens'],
    },
    image: {
      shared: '/images/services/shared/energy.png',
    },
  },
  {
    id: 'altin-degerli-maden',
    icon: 'gem',
    title: {
      tr: 'Altın ve Değerli Madenler',
      en: 'Gold & Precious Metals',
      nl: 'Goud & Edelmetalen',
    },
    shortDesc: {
      tr: 'Altın, gümüş ve değerli madenlerde uluslararası ticaret.',
      en: 'International trade in gold, silver and precious metals.',
      nl: 'Internationale handel in goud, zilver en edelmetalen.',
    },
    longDesc: {
      tr: 'Değerli maden piyasalarında uzman kadromuzla altın, gümüş ve diğer kıymetli metallerin alım-satımını gerçekleştiriyoruz. Piyasa analizleri ve güvenilir ticaret süreçlerimizle yatırımcılara ve endüstriyel kullanıcılara hizmet veriyoruz.',
      en: 'With our expert team in precious metals markets, we buy and sell gold, silver and other valuable metals. We serve investors and industrial users through market analysis and reliable trading processes.',
      nl: 'Met ons expertteam in edelmetaalmarkten kopen en verkopen wij goud, zilver en andere waardevolle metalen. Wij bedienen investeerders en industriële gebruikers via marktanalyses en betrouwbare handelsprocessen.',
    },
    features: {
      tr: ['Altın alım-satım', 'Gümüş ve platin ticareti', 'Piyasa analizi ve raporlama', 'Güvenli lojistik'],
      en: ['Gold buying and selling', 'Silver and platinum trading', 'Market analysis and reporting', 'Secure logistics'],
      nl: ['Kopen en verkopen van goud', 'Handel in zilver en platina', 'Marktanalyse en rapportage', 'Veilige logistiek'],
    },
    image: {
      shared: '/images/services/shared/gold-metals.jpg',
    },
  },
  {
    id: 'bakir-mineral',
    icon: 'mountain',
    title: {
      tr: 'Bakır ve Mineral Ticareti',
      en: 'Copper & Mineral Trading',
      nl: 'Koper- en Mineralenhandel',
    },
    shortDesc: {
      tr: 'Bakır ve endüstriyel minerallerin toptan tedarik ve ticareti.',
      en: 'Wholesale supply and trading of copper and industrial minerals.',
      nl: 'Groothandel en handel in koper en industriële mineralen.',
    },
    longDesc: {
      tr: 'Endüstriyel hammadde tedarikinde öncü rolümüzle bakır katot, bakır konsantre ve çeşitli endüstriyel minerallerin ticaretini yapıyoruz. Madencilik sektörüyle olan güçlü bağlarımız sayesinde kaliteli ve sürekli tedarik sağlıyoruz.',
      en: 'With our leading role in industrial raw material supply, we trade copper cathode, copper concentrate and various industrial minerals. Thanks to our strong ties with the mining sector, we ensure quality and continuous supply.',
      nl: 'Met onze leidende rol in de levering van industriële grondstoffen handelen wij in koperkathode, koperconcentraat en diverse industriële mineralen. Dankzij onze sterke banden met de mijnbouwsector zorgen wij voor kwaliteit en continue levering.',
    },
    features: {
      tr: ['Bakır katot ve konsantre', 'Endüstriyel mineral tedariki', 'Maden lojistiği', 'Kalite güvencesi'],
      en: ['Copper cathode and concentrate', 'Industrial mineral supply', 'Mining logistics', 'Quality assurance'],
      nl: ['Koperkathode en -concentraat', 'Levering van industriële mineralen', 'Mijnbouwlogistiek', 'Kwaliteitsborging'],
    },
    image: {
      shared: '/images/services/shared/copper-mineral.jpg',
    },
  },
  {
    id: 'hayvancilik',
    icon: 'beef',
    title: {
      tr: 'Hayvancılık',
      en: 'Livestock',
      nl: 'Veeteelt',
    },
    shortDesc: {
      tr: 'Besicilik ve canlı hayvan ticaretinde entegre çözümler.',
      en: 'Integrated solutions in livestock feeding and trading.',
      nl: 'Geïntegreerde oplossingen in veeteelt en -handel.',
    },
    longDesc: {
      tr: 'Hayvancılık sektöründe besicilik, canlı hayvan ticareti ve yem tedariki alanlarında entegre hizmetler sunuyoruz. Modern besicilik teknikleri ve kaliteli yem tedariğiyle sektöre değer katıyoruz.',
      en: 'We offer integrated services in livestock feeding, live animal trading and feed supply in the livestock sector. We add value to the industry with modern feeding techniques and quality feed supply.',
      nl: 'Wij bieden geïntegreerde diensten aan op het gebied van veevoeding, handel in levend vee en voederlevering. Wij voegen waarde toe aan de sector met moderne voedertechnieken en kwalitatieve voederlevering.',
    },
    features: {
      tr: ['Büyükbaş besicilik', 'Canlı hayvan ticareti', 'Yem tedarik ve lojistik', 'Veteriner danışmanlık'],
      en: ['Cattle feeding', 'Live animal trading', 'Feed supply and logistics', 'Veterinary consulting'],
      nl: ['Rundveehouderij', 'Handel in levend vee', 'Voederlevering en logistiek', 'Veterinair advies'],
    },
    image: {
      shared: '/images/services/shared/livestock.jpg',
    },
  },
  {
    id: 'akilli-tarim',
    icon: 'sprout',
    title: {
      tr: 'Akıllı Tarım',
      en: 'Smart Agriculture',
      nl: 'Slimme Landbouw',
    },
    shortDesc: {
      tr: 'Teknoloji destekli akıllı tarım çözümleriyle verimli ve sürdürülebilir üretim.',
      en: 'Efficient and sustainable production with technology-driven smart agriculture solutions.',
      nl: 'Efficiënte en duurzame productie met technologiegedreven slimme landbouwoplossingen.',
    },
    longDesc: {
      tr: 'IoT sensörleri, otomasyon sistemleri ve veri analitiği kullanarak tarımsal üretimde verimliliği artırıyoruz. Akıllı çiftlik çözümlerimizle su, gübre ve enerji kullanımını optimize ederek sürdürülebilir tarımın geleceğini şekillendiriyoruz.',
      en: 'We increase agricultural production efficiency using IoT sensors, automation systems and data analytics. With our smart farm solutions, we shape the future of sustainable agriculture by optimizing water, fertilizer and energy usage.',
      nl: 'Wij verhogen de efficiëntie van de landbouwproductie met behulp van IoT-sensoren, automatiseringssystemen en data-analyse. Met onze slimme boerderijoplossingen vormen wij de toekomst van duurzame landbouw door het optimaliseren van water-, mest- en energieverbruik.',
    },
    features: {
      tr: ['IoT sensör ağları', 'Tarımsal otomasyon', 'Hassas tarım teknolojileri', 'Veri analitiği ve raporlama'],
      en: ['IoT sensor networks', 'Agricultural automation', 'Precision farming technologies', 'Data analytics and reporting'],
      nl: ['IoT-sensornetwerken', 'Landbouwautomatisering', 'Precisielandbouwtechnologieën', 'Data-analyse en rapportage'],
    },
    image: {
      shared: '/images/services/shared/smart-farm-robot.png',
    },
  },
  {
    id: 'yapay-zeka',
    icon: 'brain',
    title: {
      tr: 'Yapay Zeka Çözümleri',
      en: 'Artificial Intelligence Solutions',
      nl: 'Kunstmatige Intelligentie Oplossingen',
    },
    shortDesc: {
      tr: 'İş süreçlerinizi yapay zeka ile dönüştürün, verimliliğinizi artırın.',
      en: 'Transform your business processes with AI and boost your efficiency.',
      nl: 'Transformeer uw bedrijfsprocessen met AI en verhoog uw efficiëntie.',
    },
    longDesc: {
      tr: 'Yapay zeka ve makine öğrenimi teknolojilerini iş süreçlerine entegre ederek şirketlerin dijital dönüşümüne öncülük ediyoruz. Özelleştirilmiş AI çözümleriyle karar alma süreçlerini hızlandırıyor, operasyonel verimliliği artırıyoruz.',
      en: 'We lead digital transformation of companies by integrating AI and machine learning technologies into business processes. With customized AI solutions, we accelerate decision-making and increase operational efficiency.',
      nl: 'Wij leiden de digitale transformatie van bedrijven door AI en machine learning-technologieën te integreren in bedrijfsprocessen. Met op maat gemaakte AI-oplossingen versnellen wij de besluitvorming en verhogen wij de operationele efficiëntie.',
    },
    features: {
      tr: ['Makine öğrenimi modelleri', 'Doğal dil işleme', 'Otomasyon ve süreç optimizasyonu', 'Veri madenciliği'],
      en: ['Machine learning models', 'Natural language processing', 'Automation and process optimization', 'Data mining'],
      nl: ['Machine learning-modellen', 'Natuurlijke taalverwerking', 'Automatisering en procesoptimalisatie', 'Data mining'],
    },
    image: {
      shared: '/images/services/shared/ai-stock.jpg',
    },
  },
  {
    id: 'mobilya-tekstil',
    icon: 'sofa',
    title: {
      tr: 'Mobilya, Gıda ve Tekstil',
      en: 'Furniture, Food & Textile',
      nl: 'Meubels, Voeding & Textiel',
    },
    shortDesc: {
      tr: 'Mobilya, gıda ve tekstil ürünlerinin toptan ticareti.',
      en: 'Wholesale trading of furniture, food and textile products.',
      nl: 'Groothandel in meubels, voeding en textielproducten.',
    },
    longDesc: {
      tr: 'Kuruluşumuzdan bu yana sürdürdüğümüz mobilya, gıda ve tekstil toptan ticareti faaliyetlerimizle geniş bir ürün yelpazesi sunuyoruz. Yerli üreticilerle olan güçlü bağlarımız sayesinde kaliteli ürünleri rekabetçi fiyatlarla tedarik ediyoruz.',
      en: 'We offer a wide range of products with our wholesale furniture, food and textile trading activities that we have maintained since our founding. Thanks to our strong ties with domestic manufacturers, we supply quality products at competitive prices.',
      nl: 'Wij bieden een breed scala aan producten met onze groothandelsactiviteiten in meubels, voeding en textiel die wij sinds onze oprichting onderhouden. Dankzij onze sterke banden met binnenlandse fabrikanten leveren wij kwaliteitsproducten tegen concurrerende prijzen.',
    },
    features: {
      tr: ['Mobilya toptan satış', 'Gıda ürünleri tedarik', 'Tekstil ihracat', 'Lojistik yönetimi'],
      en: ['Wholesale furniture sales', 'Food product supply', 'Textile export', 'Logistics management'],
      nl: ['Groothandel in meubels', 'Levering van voedingsproducten', 'Textielexport', 'Logistiek beheer'],
    },
    image: {
      shared: '/images/services/shared/furniture-textile.jpg',
    },
  },
];
