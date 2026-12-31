export const GCS_BASE = "https://storage.googleapis.com/eycodex/atelier-maren/images";

export const MEDIA = {
  heroLiving: `${GCS_BASE}/hero-living.jpg`,
  roomInteractive: `${GCS_BASE}/room-interactive.jpg`,
  atelierCraft: `${GCS_BASE}/atelier-craft.jpg`,
  projectBebek: `${GCS_BASE}/project-bebek.jpg`,
  projectBodrum: `${GCS_BASE}/project-bodrum.jpg`,
  catOturma: `${GCS_BASE}/cat-oturma.jpg`,
  catYemek: `${GCS_BASE}/cat-yemek.jpg`,
  catYatak: `${GCS_BASE}/cat-yatak.jpg`,
  catTamamlayici: `${GCS_BASE}/cat-tamamlayici.jpg`,
  sofaSand: `${GCS_BASE}/product-sofa-sand.jpg`,
  sofaOlive: `${GCS_BASE}/product-sofa-olive.jpg`,
  sofaTerracotta: `${GCS_BASE}/product-sofa-terracotta.jpg`,
  tableWalnut: `${GCS_BASE}/product-table-walnut.jpg`,
  armchair: `${GCS_BASE}/product-armchair.jpg`,
} as const;

export type CategoryId = "oturma" | "yemek" | "yatak" | "tamamlayici";

export interface SwatchOption {
  id: string;
  name: string;
  material: string;
  hex: string;
  image: string;
  priceDelta?: number;
  leadTime?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: CategoryId;
  categoryLabel: string;
  price: number;
  dimensions: {
    width: number;
    depth: number;
    height: number;
    seatHeight?: number;
  };
  leadTime: string;
  inStock: boolean;
  customizable: boolean;
  description: string;
  craftNote: string;
  materials: string[];
  care: string[];
  swatches: SwatchOption[];
  badge?: string;
  featured?: boolean;
}

export const CATEGORIES: Array<{
  id: CategoryId;
  title: string;
  subtitle: string;
  count: string;
  image: string;
}> = [
  {
    id: "oturma",
    title: "Oturma Grupları",
    subtitle: "Organik formlu modüler kanepeler ve heykelsi berjerler",
    count: "14 Parça",
    image: MEDIA.catOturma,
  },
  {
    id: "yemek",
    title: "Yemek Odaları",
    subtitle: "Masif Amerikan cevizi masalar ve kavisli meşe sandalyeler",
    count: "11 Parça",
    image: MEDIA.catYemek,
  },
  {
    id: "yatak",
    title: "Yatak Odaları",
    subtitle: "Belçika keteni başlıklar ve mimari dinginlik sunan karyolalar",
    count: "9 Parça",
    image: MEDIA.catYatak,
  },
  {
    id: "tamamlayici",
    title: "Tamamlayıcılar",
    subtitle: "Honlanmış traverten sehpalar, kanallı konsollar ve aydınlatma",
    count: "18 Parça",
    image: MEDIA.catTamamlayici,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "sora-sofa",
    slug: "sora-moduler-kanepe",
    name: "Sora Modüler Kanepe",
    subtitle: "Kavisli mimari silüet & derin oturum konforu",
    category: "oturma",
    categoryLabel: "Oturma Grupları",
    price: 148000,
    dimensions: { width: 310, depth: 115, height: 76, seatHeight: 41 },
    leadTime: "21 İş Günü",
    inStock: true,
    customizable: true,
    badge: "İmza Parça",
    featured: true,
    description:
      "Akışkan kavisli sırt hattı ve gizli masif ceviz bazasıyla mekânın ortasında heykel gibi duran Sora; 35 DNS yüksek esnekliğe sahip katmanlı sünger ve kaz tüyü üst dolgu sayesinde yıllar boyu formunu korur.",
    craftNote:
      "FSC sertifikalı kurutulmuş masif gürgen iskelet, el germe elastik kolon sistemi ve Martindale 85.000+ sürtünme dayanımlı Avrupa dokuma kumaşlarla İstanbul atölyemizde üretilir.",
    materials: [
      "FSC Sertifikalı Masif Gürgen İskelet",
      "Kaz Tüyü + 35 DNS HR Katmanlı Oturum",
      "Gömme Amerikan Cevizi Baza",
      "Leke İtici Avrupa Dokuma Kumaş",
    ],
    care: [
      "Nemli mikrofiber bez ve nötr sabun ile nazikçe silinebilir.",
      "Doğrudan güneş ışığından korumak doğal keten liflerinin tonunu uzun yıllar sabit tutar.",
      "Kılıf bakım ve yenileme hizmeti Atelier Maren güvencesiyle sunulur.",
    ],
    swatches: [
      {
        id: "yulaf-bukle",
        name: "Yulaf Bukle",
        material: "İtalyan Yün-Pamuk Bukle",
        hex: "#E6DFD3",
        image: MEDIA.sofaSand,
        priceDelta: 0,
        leadTime: "Stokta • 7 İş Günü",
      },
      {
        id: "adacayi-keten",
        name: "Adaçayı Keten",
        material: "Ağır Gramaj Belçika Keteni",
        hex: "#8A9480",
        image: MEDIA.sofaOlive,
        priceDelta: 6500,
        leadTime: "21 İş Günü",
      },
      {
        id: "yanik-kil",
        name: "Yanık Kil",
        material: "Dokulu Keten-Nubuk Karışım",
        hex: "#A8664A",
        image: MEDIA.sofaTerracotta,
        priceDelta: 8500,
        leadTime: "21 İş Günü",
      },
    ],
  },
  {
    id: "arden-table",
    slug: "arden-masif-yemek-masasi",
    name: "Arden Masif Yemek Masası",
    subtitle: "Kanallı silindir ayaklar & yekpare Amerikan cevizi",
    category: "yemek",
    categoryLabel: "Yemek Odaları",
    price: 118000,
    dimensions: { width: 260, depth: 105, height: 75 },
    leadTime: "24 İş Günü",
    inStock: false,
    customizable: true,
    badge: "Özel Ölçü",
    featured: true,
    description:
      "Yumuşatılmış pah kenar profili ve el işçiliği kanallı iki mimari sütun ayağıyla Arden, 8–10 kişilik davetlere rafine bir odak noktası kazandırır. Doğal mat bitkisel yağ cilası sayesinde ahşabın gerçek damar dokusunu elinizde hissedersiniz.",
    craftNote:
      "Fırınlanmış %100 masif Amerikan cevizi paneller geleneksel kırlangıç kuyruğu birleşimlerle stabilize edilir.",
    materials: [
      "%100 Masif Amerikan Cevizi (42 mm Tabla)",
      "El İşçiliği Kanallı Sütun Ayaklar",
      "Sıfır VOC Doğal Mat Yağ Koruma",
    ],
    care: [
      "Sıcak kapları doğrudan ahşap yüzeye koymaktan kaçının.",
      "Yılda bir kez doğal ahşap bakım yağı ile ilk günkü derinliğini tazeleyin.",
    ],
    swatches: [
      {
        id: "amerikan-cevizi",
        name: "Amerikan Cevizi",
        material: "Doğal Mat Yağlı Masif Ceviz",
        hex: "#5A4234",
        image: MEDIA.tableWalnut,
        priceDelta: 0,
        leadTime: "24 İş Günü",
      },
      {
        id: "isli-mese",
        name: "İsli Meşe",
        material: "Fırçalanmış Avrupa Meşesi",
        hex: "#7A6A58",
        image: MEDIA.catYemek,
        priceDelta: -7000,
        leadTime: "21 İş Günü",
      },
    ],
  },
  {
    id: "vela-armchair",
    slug: "vela-masif-berjer",
    name: "Vela Masif Berjer",
    subtitle: "Oymalı doğal ahşap iskelet & kucaklayıcı bukle",
    category: "oturma",
    categoryLabel: "Oturma Grupları",
    price: 54000,
    dimensions: { width: 78, depth: 84, height: 79, seatHeight: 42 },
    leadTime: "Stokta • 5 İş Günü",
    inStock: true,
    customizable: true,
    badge: "Hızlı Teslim",
    featured: true,
    description:
      "İskandinav marangozluk mirasını çağdaş İtalyan oranlarıyla buluşturan Vela Berjer; tek parça akışkan kolçak formuyla hem okuma köşelerinde hem de ana salon kompozisyonlarında zahmetsiz bir denge kurar.",
    craftNote:
      "Her bir kolçak eğrisi zanaatkârlarımız tarafından elle zımparalanarak ipeksi dokunuşa kavuşturulur.",
    materials: [
      "Masif Avrupa Meşesi / Ceviz Gövde",
      "Doğal Yün Bukle Minderler",
      "Gizli Çelik Bağlantı Takviyesi",
    ],
    care: [
      "Fermuarlı minder kılıfları kuru temizlemeye uygundur.",
      "Ahşap yüzeyleri kuru yumuşak pamuklu bezle silin.",
    ],
    swatches: [
      {
        id: "dogal-mese-bukle",
        name: "Doğal Meşe & Krem Bukle",
        material: "Masif Meşe + Yulaf Bukle",
        hex: "#C5A888",
        image: MEDIA.armchair,
        priceDelta: 0,
        leadTime: "Stokta • 5 İş Günü",
      },
      {
        id: "ceviz-keten",
        name: "Ceviz & Ham Keten",
        material: "Amerikan Cevizi + Belçika Keteni",
        hex: "#5E4536",
        image: MEDIA.roomInteractive,
        priceDelta: 3500,
        leadTime: "18 İş Günü",
      },
    ],
  },
  {
    id: "monolit-table",
    slug: "monolit-traverten-sehpa",
    name: "Monolit Traverten Sehpa",
    subtitle: "Organik kesim Denizli honlanmış doğal taş",
    category: "tamamlayici",
    categoryLabel: "Tamamlayıcılar",
    price: 46500,
    dimensions: { width: 135, depth: 82, height: 36 },
    leadTime: "14 İş Günü",
    inStock: true,
    customizable: true,
    badge: "Doğal Taş",
    featured: true,
    description:
      "Denizli ocaklarından özenle seçilen damarlı traverten blokların organik formda işlenmesiyle ortaya çıkan Monolit, her parçada doğanın benzersiz jeolojik izini taşır.",
    craftNote:
      "Yüzey gözenekleri doğal görünümü koruyacak şekilde şeffaf taş emprenye ile sıvı ve lekelere karşı korumaya alınır.",
    materials: [
      "%100 Honlanmış Denizli Traverten",
      "Organik Pahlı Tabla & Heykelsi Ayak",
      "İtalyan Taş Koruyucu Emprenye",
    ],
    care: [
      "Asidik (limon, sirke) temizleyiciler yerine yalnızca pH nötr taş temizleyici kullanın.",
    ],
    swatches: [
      {
        id: "krem-traverten",
        name: "Krem Honlu Traverten",
        material: "Vein-Cut Denizli Traverten",
        hex: "#D9CEBE",
        image: MEDIA.roomInteractive,
        priceDelta: 0,
        leadTime: "Stokta • 7 İş Günü",
      },
      {
        id: "kum-traverten",
        name: "Sıcak Kum Traverten",
        material: "Cross-Cut Doğal Traverten",
        hex: "#C4B49D",
        image: MEDIA.heroLiving,
        priceDelta: 2500,
        leadTime: "14 İş Günü",
      },
    ],
  },
  {
    id: "flute-console",
    slug: "flute-mese-traverten-konsol",
    name: "Flute Meşe & Traverten Konsol",
    subtitle: "Kanallı masif meşe kapaklar & yekpare taş üst tabla",
    category: "tamamlayici",
    categoryLabel: "Tamamlayıcılar",
    price: 94000,
    dimensions: { width: 210, depth: 48, height: 78 },
    leadTime: "21 İş Günü",
    inStock: false,
    customizable: true,
    featured: true,
    description:
      "Dikey ritmik ahşap oluklarıyla gün ışığını yakalayan Flute Konsol, üstündeki 20 mm honlanmış traverten tabla ve bas-aç sessiz Blum menteşe mekanizmasıyla fonksiyonel zarafeti bir araya getirir.",
    craftNote:
      "İç bölmelerde ayarlanabilir masif raflar ve gizli kablo geçiş kanalı bulunur.",
    materials: [
      "Kanallı Masif Meşe Cephe",
      "20 mm Honlanmış Traverten Üst Tabla",
      "Blum Soft-Close Mekanizma",
    ],
    care: ["Hafif nemli yumuşak bezle silinip hemen kurulanması önerilir."],
    swatches: [
      {
        id: "dogal-mese",
        name: "Doğal Meşe & Traverten",
        material: "Fırçalanmış Meşe + Honlu Taş",
        hex: "#BEA584",
        image: MEDIA.catTamamlayici,
        priceDelta: 0,
        leadTime: "21 İş Günü",
      },
    ],
  },
  {
    id: "solis-bed",
    slug: "solis-mimari-keten-karyola",
    name: "Solis Mimari Keten Karyola",
    subtitle: "Geniş yastıklı keten başlık & alçak platform",
    category: "yatak",
    categoryLabel: "Yatak Odaları",
    price: 112000,
    dimensions: { width: 218, depth: 226, height: 108 },
    leadTime: "21 İş Günü",
    inStock: false,
    customizable: true,
    badge: "Yatak Odası",
    featured: true,
    description:
      "Yatak odasında butik otel dinginliği kurmak için tasarlanan Solis; yanlara taşan mimari başlığı, çıkarılabilir %100 Belçika keteni kılıfı ve ortopedik kayın lata sistemiyle kusursuz uyku ortamı sunar.",
    craftNote:
      "160×200, 180×200 ve 200×200 cm yatak ölçülerine ek olarak opsiyonel yüzer ceviz komodinlerle entegre edilebilir.",
    materials: [
      "%100 Yıkanmış Belçika Keteni",
      "Masif Kayın Ortopedik Lata Sistemi",
      "Opsiyonel Yüzer Ceviz Komodin",
    ],
    care: ["Başlık ve baza kılıfları tamamen çıkarılabilir ve kuru temizlenebilir."],
    swatches: [
      {
        id: "tas-keten",
        name: "Taş Beji Keten",
        material: "Yıkanmış Belçika Keteni",
        hex: "#D5CEC3",
        image: MEDIA.catYatak,
        priceDelta: 0,
        leadTime: "21 İş Günü",
      },
    ],
  },
  {
    id: "luma-lamp",
    slug: "luma-kaymaktasi-lambader",
    name: "Luma Kaymaktaşı Lambader",
    subtitle: "Fırçalanmış pirinç yay gövde & İspanyol alabaster kubbe",
    category: "tamamlayici",
    categoryLabel: "Tamamlayıcılar",
    price: 38500,
    dimensions: { width: 118, depth: 42, height: 198 },
    leadTime: "10 İş Günü",
    inStock: true,
    customizable: false,
    description:
      "Doğal damarlı İspanyol kaymaktaşı (alabaster) kubbesi 2700K sıcak ışığı yumuşatarak mekâna dingin bir akşam atmosferi yayar. Zarif kavisli pirinç gövdesi kanepe veya okuma koltuğunun üzerine süzülür.",
    craftNote: "Dimmer destekli ayak anahtarı ve örgü keten kablo ile teslim edilir.",
    materials: [
      "Doğal Damarlı İspanyol Kaymaktaşı",
      "Fırçalanmış Masif Pirinç Gövde",
      "2700K Sıcak Dimmerli LED",
    ],
    care: ["Kuru toz beziyle nazikçe temizlenmelidir."],
    swatches: [
      {
        id: "fircali-pirinc",
        name: "Fırçalanmış Pirinç",
        material: "Alabaster + Pirinç",
        hex: "#C5A869",
        image: MEDIA.roomInteractive,
        priceDelta: 0,
        leadTime: "Stokta • 5 İş Günü",
      },
    ],
  },
  {
    id: "kora-rug",
    slug: "kora-el-dokuma-yun-hali",
    name: "Kora El Dokuma Yün Halı",
    subtitle: "Yüksek ilmek dokulu %100 Yeni Zelanda yünü",
    category: "tamamlayici",
    categoryLabel: "Tamamlayıcılar",
    price: 42000,
    dimensions: { width: 240, depth: 340, height: 2 },
    leadTime: "Stokta • 5 İş Günü",
    inStock: true,
    customizable: true,
    description:
      "Ağartılmamış doğal yün ipliklerle el tezgâhlarında dokunan Kora, ayak altında sıcak bir mimari zemin oluşturur ve salonun akustik dinginliğini belirgin biçimde artırır.",
    craftNote: "İstenilen oda ölçüsüne göre özel en ve boyda dokunabilir.",
    materials: [
      "%100 Doğal Yeni Zelanda Yünü",
      "Organik Pamuk Taban Dokuma",
      "Antistatik & Akustik Yumuşatma",
    ],
    care: ["Fırçasız vakum başlığıyla haftalık süpürme önerilir."],
    swatches: [
      {
        id: "ham-yulaf",
        name: "Ham Yulaf",
        material: "Doğal Boyasız Yün",
        hex: "#DDD5C7",
        image: MEDIA.roomInteractive,
        priceDelta: 0,
        leadTime: "Stokta • 5 İş Günü",
      },
    ],
  },
];

export interface RoomHotspot {
  id: string;
  productSlug: string;
  label: string;
  x: number; // percentage
  y: number; // percentage
}

export const ROOM_HOTSPOTS: RoomHotspot[] = [
  { id: "hs-sofa", productSlug: "sora-moduler-kanepe", label: "Sora Kanepe", x: 34, y: 63 },
  { id: "hs-coffee", productSlug: "monolit-traverten-sehpa", label: "Monolit Sehpa", x: 50, y: 74 },
  { id: "hs-chair", productSlug: "vela-masif-berjer", label: "Vela Berjer", x: 78, y: 66 },
  { id: "hs-lamp", productSlug: "luma-kaymaktasi-lambader", label: "Luma Lambader", x: 63, y: 37 },
  { id: "hs-rug", productSlug: "kora-el-dokuma-yun-hali", label: "Kora Yün Halı", x: 24, y: 87 },
];

export interface ArchitecturalProject {
  id: string;
  title: string;
  location: string;
  year: string;
  area: string;
  scope: string;
  image: string;
  summary: string;
  piecesUsed: string[];
}

export const PROJECTS: ArchitecturalProject[] = [
  {
    id: "bebek-rezidans",
    title: "Bebek Boğaz Rezidansı",
    location: "Beşiktaş, İstanbul",
    year: "2026",
    area: "285 m²",
    scope: "Özel Ölçü Salon, Yemek Odası & Sabit Ahşap",
    image: MEDIA.projectBebek,
    summary:
      "Boğaz ışığını kesmeyen alçak profilli özel üretim Sora modüler oturma grubu, monoblok traverten şömine çevresi ve isli Amerikan cevizi kütüphane duvarıyla kurgulanan sakin kent rezidansı.",
    piecesUsed: ["Sora Modüler Kanepe (420 cm özel ölçü)", "Monolit Traverten Sehpa", "Arden Yemek Masası"],
  },
  {
    id: "bodrum-tas-villa",
    title: "Yalıkavak Taş Villa",
    location: "Bodrum, Muğla",
    year: "2026",
    area: "410 m²",
    scope: "Anahtar Teslim İç Mekân & Teras Mobilyaları",
    image: MEDIA.projectBodrum,
    summary:
      "Kireç sıvalı Ege taş duvarlarını nefes alan ham Belçika keteni, fırçalanmış masif meşe ve ham traverten bloklarla dengeleyen dingin yaz-kış yaşam alanı.",
    piecesUsed: ["Sora Modüler Kanepe (Ham Keten)", "Monolit İkili Sehpa Seti", "Solis Mimari Keten Karyola"],
  },
  {
    id: "nisantasi-penthouse",
    title: "Teşvikiye Galeri Penthouse",
    location: "Nişantaşı, İstanbul",
    year: "2025",
    area: "220 m²",
    scope: "Kürasyon, Aydınlatma & Kişiye Özel Üretim",
    image: MEDIA.heroLiving,
    summary:
      "Yüksek tavanlı tarihi apartman dairesinde modern heykel koleksiyonuna eşlik eden monokrom kireçtaşı palet, kanallı meşe depolama çözümleri ve sıcak alabaster aydınlatmalar.",
    piecesUsed: ["Vela Masif Berjer", "Flute Meşe & Traverten Konsol", "Luma Kaymaktaşı Lambader"],
  },
];

export const MATERIAL_LIBRARY = [
  {
    group: "Dokuma & Döşemelikler",
    description:
      "Belçika ve Kuzey İtalya dokuma atölyelerinden seçilen, Martindale 80.000+ sürtünme dayanımlı, OEKO-TEX sertifikalı doğal elyaflar.",
    items: [
      { name: "Yulaf Bukle", origin: "Como, İtalya", spec: "%65 Yün • %35 Pamuk • 680 gr/m²", hex: "#E6DFD3" },
      { name: "Adaçayı Belçika Keteni", origin: "Kortrijk, Belçika", spec: "%100 Yıkanmış Keten • 540 gr/m²", hex: "#8A9480" },
      { name: "Yanık Kil Nubuk-Keten", origin: "Biella, İtalya", spec: "Leke İtici Nano Apre • 610 gr/m²", hex: "#A8664A" },
      { name: "Taş Beji Bouclé", origin: "Como, İtalya", spec: "Yumuşak İlmek Doku • 650 gr/m²", hex: "#CFC7BA" },
    ],
  },
  {
    group: "Masif Ahşaplar",
    description:
      "FSC sertifikalı sürdürülebilir ormanlardan seçilen, %8 nem dengesinde fırınlanıp sıfır VOC bitkisel yağlarla korunan gerçek masif keresteler.",
    items: [
      { name: "Amerikan Cevizi", origin: "FSC Kuzey Amerika", spec: "Doğal Mat Bitkisel Yağ Cila", hex: "#5A4234" },
      { name: "Doğal Avrupa Meşesi", origin: "FSC Slavonya", spec: "Fırçalanmış Açık Damar Doku", hex: "#C5A888" },
      { name: "İsli Meşe", origin: "FSC Avrupa", spec: "Termal Derinleştirilmiş Ton", hex: "#736353" },
      { name: "Doğal Dişbudak", origin: "FSC Karadeniz", spec: "Yüksek Esneklikli Kavisli İşçilik", hex: "#D6C5AD" },
    ],
  },
  {
    group: "Doğal Taş & Metaller",
    description:
      "Anadolu'nun köklü taş ocaklarından blok halinde seçilen honlu travertenler ve zamanla patina alan masif pirinç detaylar.",
    items: [
      { name: "Denizli Krem Traverten", origin: "Denizli, Türkiye", spec: "Vein-Cut Honlu + İtalyan Emprenye", hex: "#DCD2C2" },
      { name: "Sıcak Kum Traverten", origin: "Denizli, Türkiye", spec: "Cross-Cut Doğal Gözenekli", hex: "#C5B59F" },
      { name: "İspanyol Kaymaktaşı", origin: "Aragon, İspanya", spec: "Yarı Saydam Doğal Damarlı Alabaster", hex: "#EFE8DC" },
      { name: "Fırçalanmış Pirinç", origin: "İstanbul Atölye", spec: "El Fırçalaması Mat Koruyuculu", hex: "#B99A5B" },
    ],
  },
];

export const FAQS = [
  {
    q: "Mobilyaları evimin ölçüsüne göre özel ürettirebilir miyim?",
    a: "Evet. Koleksiyonumuzdaki kanepeler, yemek masaları, konsollar ve karyolaların neredeyse tamamı mekânınızın santimetresine göre uyarlanır. Oda ölçülerinizi veya mimari planınızı paylaştığınızda iç mimar ekibimiz 24 saat içinde 2B yerleşim önerisi ve net fiyat teklifi hazırlar.",
  },
  {
    q: "Teslimat, nakliye ve kurulum nasıl ilerliyor?",
    a: "İstanbul, Ankara, İzmir ve Bodrum başta olmak üzere tüm Türkiye'ye kendi uzman lojistik ve montaj ekibimizle ücretsiz beyaz eldiven teslimat yapıyoruz. Ürünler odanıza yerleştirilir, kurulumu tamamlanır ve tüm ambalajlar geri dönüşüme alınır.",
  },
  {
    q: "Kumaş ve ahşap kartelasını sipariş öncesi görebilir miyim?",
    a: "Elbette. Nişantaşı Showroom'umuzda tüm dokuları gün ışığında inceleyebilir ya da dilediğiniz 5 kumaş/ahşap numunesini içeren ücretsiz 'Atelier Maren Kartela Kutusu'nu adresinize talep edebilirsiniz.",
  },
  {
    q: "Garanti süresi ve satış sonrası bakım desteği nedir?",
    a: "Tüm masif ahşap ve iskelet yapılarımız 5 yıl Atelier Maren yapısal garanti altındadır. Yıllar sonra kılıf yenileme veya ahşap yağ bakımı talep ettiğinizde atölye ekibimiz yerinde destek sağlar.",
  },
];

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(amount);
}
