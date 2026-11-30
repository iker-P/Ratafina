import { Language, ServiceItem, CatalogItem, BlogPost } from '../types';
import {
  ETIQUETA_HERALDICA_DRAC,
  ETIQUETA_VINTAGE,
  CAIXA_FUSTA_IMAGE,
  TRADICIO_CLASSICA_IMAGE,
  GRAN_RESERVA_DRAC_IMAGE,
  SERVICE_1_IMAGE,
  SERVICE_2_IMAGE,
  SERVICE_3_IMAGE,
} from '../data/content';

export interface TranslationSchema {
  nav: {
    inici: string;
    serveis: string;
    quisom: string;
    blog: string;
    tracking: string;
    contacte: string;
    quoteCta: string;
    cartLabel: string;
    brandSubline: string;
    mobileTagline: string;
  };
  hero: {
    originKicker: string;
    heritageLine: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trust1: string;
    trust2: string;
    showcaseTitle: string;
    tabDrac: string;
    tabTradicio: string;
    viewArt: string;
    dracTitle: string;
    dracSub: string;
    tradicioTitle: string;
    tradicioSub: string;
    footerNote: string;
    metrics: {
      val1: string;
      label1: string;
      desc1: string;
      val2: string;
      label2: string;
      desc2: string;
      val3: string;
      label3: string;
      desc3: string;
      val4: string;
      label4: string;
      desc4: string;
    };
  };
  catalog: {
    kicker: string;
    title: string;
    subtitle: string;
    b2bNote: string;
    requestPriceList: string;
    agingLabel: string;
    botanicalsLabel: string;
    herbsUnit: string;
    b2bPriceLabel: string;
    retailLabel: string;
    tastingSheetBtn: string;
    addToCartBtn: string;
    addedFeedback: string;
    viewArtBtn: string;
    tastingModalHeading: string;
    botanicalsHeading: string;
    pairingHeading: string;
    originLabel: string;
    abvLabel: string;
    closeBtn: string;
    requestSampleBtn: string;
    items: CatalogItem[];
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    servicePrefix: string;
    techRefLabel: string;
    customsLabel: string;
    highlightsLabel: string;
    detailsBtn: string;
    quoteBtn: string;
    modalSpecsTitle: string;
    modalReqsTitle: string;
    requestOpBtn: string;
    items: ServiceItem[];
  };
  about: {
    kicker: string;
    titleLine1: string;
    titleAccent: string;
    p1: string;
    p2: string;
    p3: string;
    imageAlt: string;
    crestSubtitle: string;
    crestDesc: string;
    pillars: {
      title: string;
      desc: string;
    }[];
  };
  blog: {
    kicker: string;
    title: string;
    subtitle: string;
    readArticle: string;
    authorPrefix: string;
    editorialNoteTitle: string;
    editorialNoteBody: string;
    closeBtn: string;
    posts: BlogPost[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    office1Title: string;
    office1Sub: string;
    office2Title: string;
    office2Sub: string;
    hoursTitle: string;
    hoursLine1: string;
    hoursLine2: string;
    formTitle: string;
    formSub: string;
    opTypeLabel: string;
    opTypes: { value: string; label: string }[];
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    prefillPrefix: string;
    submitBtn: string;
    submittingBtn: string;
    gdprNote: string;
    errName: string;
    errCompany: string;
    errEmailReq: string;
    errEmailFmt: string;
    errMsg: string;
    successTag: string;
    successTitle: string;
    successBody1: string;
    successBody2: string;
    successDateLabel: string;
    successOpLabel: string;
    resetBtn: string;
  };
  quote: {
    title: string;
    subtitle: string;
    preselected: string;
    originLabel: string;
    origins: string[];
    destLabel: string;
    dests: string[];
    volumeLabel: string;
    palletsUnit: string;
    bottlesUnit: string;
    scale1: string;
    scale2: string;
    scale3: string;
    incotermLabel: string;
    incoterms: { value: string; label: string }[];
    reeferTitle: string;
    reeferSub: string;
    reeferIncluded: string;
    transitLabel: string;
    transitEU: string;
    transitSea: string;
    costLabel: string;
    costNote: string;
    perBottle: string;
    cancelBtn: string;
    submitBtn: string;
    generatingBtn: string;
  };
  cart: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    exploreBtn: string;
    subtotalLabel: string;
    shippingNote: string;
    removeBtn: string;
    checkoutBtn: string;
    clearBtn: string;
    orderConfirmedTitle: string;
    orderConfirmedDesc: string;
  };
  footer: {
    studentTitle: string;
    studentBody: string;
    brandDesc: string;
    locationLine: string;
    navTitle: string;
    hubsTitle: string;
    legalTitle: string;
    legalLinks: {
      avis: string;
      privacitat: string;
      cookies: string;
      incoterms: string;
    };
    copyright: string;
    bottomOrigin: string;
  };
  legal: {
    reminder: string;
    closeBtn: string;
    docs: Record<'avis' | 'privacitat' | 'cookies' | 'incoterms', { title: string; tag: string; body: string[] }>;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  ca: {
    nav: {
      inici: 'Inici',
      serveis: 'Serveis / Catàleg',
      quisom: 'Qui Som',
      blog: 'Blog',
      tracking: 'Seguiment',
      contacte: 'Contacte',
      quoteCta: 'Demanar Cotització',
      cartLabel: 'Comanda',
      brandSubline: 'LICOR CATALÀ',
      mobileTagline: 'Can Mariana (Vandellòs) · Exportació: +34 977 82 44 22',
    },
    hero: {
      originKicker: 'Masia Can Mariana · Vandellòs, El Baix Camp · Des de 1910',
      heritageLine: 'Alta Licoreria Catalana & Logística Internacional',
      headlinePrefix: 'L’ànima tradicional de Catalunya al món:',
      headlineAccent: 'Ratafina de Can Mariana',
      headlineSuffix: 'i comerç exterior de precisió.',
      subtitle:
        'Des de 1910 elaborem a Vandellòs la ratafia més noble del nostre territori amb nous verdes collides la nit de Sant Joan i 40 dies a sol i serena. Sota la custòdia del Drac i la Senyera, unim l’artesania gurmet amb transport refrigerat a 15°C i gestió duanera global.',
      primaryCta: 'Demanar Cotització',
      secondaryCta: 'Veure Serveis',
      trust1: 'Certificat d’accises EMCS i traçabilitat de lot',
      trust2: 'Contenidors reefer sensoritzats a 14°C – 16°C',
      showcaseTitle: 'Col·lecció de Cellers · Edicions Oficials',
      tabDrac: 'Gran Reserva Drac Negre',
      tabTradicio: 'Tradició Clàssica',
      viewArt: 'Veure Etiqueta Tradicional',
      dracTitle: 'Gran Reserva Drac Negre · 31% vol.',
      dracSub: '36 mesos en bótes centenàries de roure · Edició 1910',
      tradicioTitle: 'Tradició Clàssica · 28% vol.',
      tradicioSub: '40 dies a sol i serena · Segell de lacre català',
      footerNote: 'Presidit pel Drac de Catalunya i les Quatre Barres',
      metrics: {
        val1: 'Des de 1910',
        label1: 'Masia Can Mariana',
        desc1: 'Quatre generacions a Vandellòs (El Baix Camp).',
        val2: '40 Dies',
        label2: 'A Sol i Serena',
        desc2: 'Maceració solar natural amb nous de Sant Joan.',
        val3: '14°C – 16°C',
        label3: 'Cadena de Fred Reefer',
        desc3: 'Protecció tèrmica integral fins a destí final.',
        val4: '+28 Països',
        label4: 'Exportació Gurmet',
        desc4: 'Port de Tarragona i ZAL 2 Port de Barcelona.',
      },
    },
    catalog: {
      kicker: 'Edicions Gurmet & Compra Directa B2B',
      title: 'La Col·lecció de Ratafia de Can Mariana',
      subtitle:
        'Tres expressions magistrals del nostre celler a Vandellòs. Ampolles vestides amb or repussat, pergamí tradicional i estoigs de fusta noble per a taules distingides i importadors internacionals.',
      b2bNote: 'Tarifes B2B per a restauració i exportació · Comanda unitària o per caixes de 6 ampolles.',
      requestPriceList: 'Sol·licitar tarifari d’exportació',
      agingLabel: 'Criança',
      botanicalsLabel: 'Botànics',
      herbsUnit: 'herbes i nous',
      b2bPriceLabel: 'Tarifa B2B',
      retailLabel: 'PVP recomanat',
      tastingSheetBtn: 'Fitxa de Tast',
      addToCartBtn: 'Afegir a Comanda',
      addedFeedback: 'Afegit',
      viewArtBtn: 'Ampliar',
      tastingModalHeading: 'Notes de Tast del Mestre Destil·lador',
      botanicalsHeading: 'Botànics Collits al Baix Camp i Serra de Llaberia',
      pairingHeading: 'Maridatges Recomanats',
      originLabel: 'Origen',
      abvLabel: 'Graduació',
      closeBtn: 'Tancar',
      requestSampleBtn: 'Demanar Mostra B2B',
      items: [
        {
          id: 'ratafina-can-mariana-gran-reserva-drac',
          name: 'Ratafina de Can Mariana · Gran Reserva Drac Negre',
          edition: 'Luxe Tradicional en Negre i Or · Des de 1910',
          alcoholPercent: 31,
          aging: '36 mesos en bótes de roure centenari',
          volume: '70 cl',
          priceB2B: '26,50 € / amp.',
          unitPriceNum: 26.5,
          priceRetail: '52,00 €',
          description:
            'La joia més noble del nostre celler. Presidida pel Drac tradicional, la Creu de Sant Jordi i les quatre barres daurades, reposa 3 anys en bótes centenàries de roure. Notes profundes de nou torrada del Baix Camp, cacau, figues seques i fusta noble.',
          herbsCount: 48,
          tastingNotes: [
            'Ambre fosc profund amb reflexos d’or vell',
            'Roure torrat, garrofa, cafè en gra i canyella',
            'Final llarg amb frescor balsàmica de romaní salvatge',
          ],
          pairing: [
            'Xocolata negra 85% d’Agramunt amb escates de sal',
            'Formatges blaus artesans de muntanya',
          ],
          botanicals: [
            'Nous verdes de Sant Joan a Vandellòs',
            'Herba de Sant Joan',
            'Marialluïsa',
            'Anís estrellat',
            'Sàlvia i sajolida',
            'Canyella de Ceilan',
          ],
          origin: 'Masia Can Mariana, Vandellòs (El Baix Camp)',
          image: GRAN_RESERVA_DRAC_IMAGE,
          labelArt: ETIQUETA_HERALDICA_DRAC,
        },
        {
          id: 'ratafina-can-mariana-tradicio-vintage',
          name: 'Ratafina de Can Mariana · Tradició Clàssica',
          edition: 'Pergamí Il·lustrat & Segell de Lacre · Recepta 1910',
          alcoholPercent: 28,
          aging: '18 mesos a sol i serena i tina de fusta',
          volume: '70 cl',
          priceB2B: '16,20 € / amp.',
          unitPriceNum: 16.2,
          priceRetail: '32,50 €',
          description:
            'L’essència autèntica de les sobretaules catalanes. Presentada amb estoig color pergamí, casc de cavaller coronat pel drac daurat, la Creu de Sant Jordi i segell de lacre vermell amb les quatre barres.',
          herbsCount: 42,
          tastingNotes: [
            'Aroma vibrant de nou tendra i herbes fresques',
            'Tocs florals de saüc, tarongina i timó',
            'Entrada vellutada, càlida i equilibrada',
          ],
          pairing: [
            'Carquinyolis d’ametlla i avellana del Baix Camp',
            'Crema catalana caramel·litzada',
          ],
          botanicals: [
            'Nous verdes de Sant Joan',
            'Timó llimoner de la Serra de Llaberia',
            'Flor de saüc de Vandellòs',
            'Poniol i menta piperita',
            'Coriandre i pell de taronja amarga',
          ],
          origin: 'Serra de Llaberia i Vandellòs (El Baix Camp)',
          image: TRADICIO_CLASSICA_IMAGE,
          labelArt: ETIQUETA_VINTAGE,
        },
        {
          id: 'ratafina-can-mariana-seleccio-drac-b2b',
          name: 'Ratafina de Can Mariana · Caixa Fusta Edició Especial',
          edition: 'Estoig de Roure Pirogravat · Exportació Selecta',
          alcoholPercent: 30,
          aging: 'Lot numerat amb certificació tèrmica d’exportació',
          volume: 'Ampolla + Caixa Fusta (70 cl)',
          priceB2B: '34,00 € / estoig',
          unitPriceNum: 34.0,
          priceRetail: '68,00 €',
          description:
            'Presentació institucional i de col·lecció amb caixa de fusta fosca gravada a foc amb la R del Drac de Can Mariana. Dissenyada per a regals corporatius d’alta direcció, botigues delicatessen i cartes de sommeliers.',
          herbsCount: 48,
          tastingNotes: [
            'Cos estructurat i brillant d’ambre caoba',
            'Equilibri entre espècies càlides i nou verda madura',
            'Embalatge tèrmic homologat per a rutes oceàniques',
          ],
          pairing: [
            'Postres d’alta gastronomia i xocolateria fina',
            'Degustacions privades i recepcions oficials',
          ],
          botanicals: [
            'Col·lecció dels 48 botànics del Baix Camp',
            'Nous de les muntanyes de Vandellòs',
          ],
          origin: 'Masia Can Mariana & ZAL 2 Port de Barcelona',
          image: CAIXA_FUSTA_IMAGE,
          labelArt: CAIXA_FUSTA_IMAGE,
        },
      ],
    },
    services: {
      kicker: 'Operativa Logística & Comerç Exterior',
      title: 'Els Tres Productes Logístics d’Exportació',
      subtitle:
        'Enginyeria logística i comerç exterior de precisió: uneixem l’elaboració artesanal de Vandellòs amb estandardització paletitzada EUR-EPAL, cadena de fred reefer sota règim suspensiu EMCS i distribució fiscal global.',
      servicePrefix: 'PROD. LOGÍSTIC',
      techRefLabel: 'Ref. Interna',
      customsLabel: 'Codi TARIC / Norma',
      highlightsLabel: 'Especificacions Tècniques d’Operativa',
      detailsBtn: 'Fitxa Tècnica',
      quoteBtn: 'Cotitzar',
      modalSpecsTitle: 'Paràmetres Tècnics de Comerç Internacional',
      modalReqsTitle: 'Protocols normatius, documentals i d’estiba inclosos',
      requestOpBtn: 'Sol·licitar Operació',
      items: [
        {
          id: 'ratafia-reserva-export',
          number: '01',
          technicalRef: 'CM-LOG-01 · EXP-PACK',
          customsCode: 'TARIC 2208.70.10 · GS1-128',
          title: 'Condicionament Exportació, Paletització EUR & Homologació Normativa',
          shortDesc:
            'Preparació de lots sota partida TARIC 2208.70.10, paletització EUR-EPAL (1200×800 mm), embalatge ISTA-3A i etiquetatge legal UE, FDA/TTB i Japó.',
          fullDesc:
            'Producte logístic d’origen a la planta d’envasat de Vandellòs. Cada ampolla de ratafia (macerada 40 dies a sol i serena i envellida fins a 36 mesos en roure) s’expedeix en caixes reforçades de 6 unitats amb separadors cel·lulars anti-impacte ISTA-3A, retractilat tèrmic amb cantells i codificació logístico-duanera SSCC / GS1-128.',
          image: SERVICE_1_IMAGE,
          badge: 'Unitat de Càrrega & Compliance',
          features: [
            'Paletització certificada EUR-EPAL (1200×800×1420 mm): 4 capes × 15 caixes (60 caixes / 360 ampolles · ~680 kg bruts)',
            'Classificació aranzelària TARIC 2208.70.10 (licors amb grau alcohòlic 28%–31% vol. en envasos ≤ 2L)',
            'Homologació d’etiquetatge multilingüe: Reg. UE 1169/2011, COLA/FDA (EUA) i Llei Sanitària JFIR (Japó)',
            'Emissió de Certificat d’Origen no preferencial, butlletí d’anàlisi enològic i traçabilitat SSCC',
          ],
          specs: [
            { label: 'Unitat de càrrega', value: 'EUR-EPAL 1200×800 mm (680 kg)' },
            { label: 'Partida TARIC', value: '2208.70.10 (28%–31% vol.)' },
            { label: 'Embalatge', value: 'ISTA-3A · Cairell + GS1-128' },
            { label: 'Homologació', value: 'UE 1169/2011 · TTB · JFIR' },
          ],
        },
        {
          id: 'logistica-cadena-fred',
          number: '02',
          technicalRef: 'CM-LOG-02 · RFR-EMCS',
          customsCode: 'ISO 1AAA Reefer · EMCS / e-DA',
          title: 'Transport Marítim Reefer (15°C) & Enginyeria Duanera II.EE.',
          shortDesc:
            'Noli oceànic en contenidors 20’ / 40’ High Cube Reefer (14°C–16°C) amb IoT EN 12830, circulació en règim suspensiu EMCS (e-DA), DUA 1000 i B/L.',
          fullDesc:
            'Solució integral de transport internacional amb control tèrmic i gestió d’Impostos Especials (II.EE.). Operem exclusivament en unitats Reefer calibrades a 14,0°C–16,0°C (±0,3°C · 65% HR) sota pòlissa d’assegurança Institute Cargo Clauses (A), despatxant des de Port de Tarragona i ZAL 2 Port de Barcelona.',
          image: SERVICE_2_IMAGE,
          badge: 'FCL / LCL Reefer & Duanes',
          features: [
            'Contenidors ISO 1AAA 20’RF (11 palets EUR) i 40’HCRF (23 palets EUR) a 14°C–16°C i 65% HR amb datalògger EN 12830',
            'Circulació d’alcohol en règim suspensiu sota CAE mitjançant EMCS / e-DA amb generació de codi ARC',
            'Despatx DUA d’Exportació (Codi 1000), emissió de Clean On Board Bill of Lading (B/L) i EUR-1 / REX',
            'Cobertura asseguradora integral Institute Cargo Clauses (A) sota Incoterms® 2020 (EXW, FCA, FOB, CIF, DDP)',
          ],
          specs: [
            { label: 'Estabilitat tèrmica', value: '14°C–16°C (±0,3°C · 65% HR)' },
            { label: 'Capacitat FCL', value: '11 EUR (20’RF) / 23 EUR (40’HC)' },
            { label: 'Règim fiscal/duaner', value: 'CAE · EMCS (ARC) · DUA 1000' },
            { label: 'Hubs & Assegurança', value: 'BCN ZAL2 / TGN · ICC (A)' },
          ],
        },
        {
          id: 'distribucio-horeca-b2b',
          number: '03',
          technicalRef: 'CM-LOG-03 · DDA-B2B',
          customsCode: 'Incoterms® DDP/DAP · Dipòsit DDA',
          title: 'Cross-Docking en Dipòsit Fiscal (DDA) & Distribució Horeca B2B',
          shortDesc:
            'Estoc estratègic en dipòsits duaners europeus i hubs extracomunitaris per a grupatge refrigerat LTL (48–72h UE) i lliurament clau en mà DDP.',
          fullDesc:
            'Arquitectura de distribució capil·lar B2B orientada a importadors i restauració Michelin a 28+ països. El cross-docking en dipòsits fiscals (París-Rungis, Milà, Rotterdam, Londres, Yokohama i Newark) permet diferir la meritació d’accises fins a la posada a consum final.',
          image: SERVICE_3_IMAGE,
          badge: 'Dipòsits Fiscals & LTL 15°C',
          features: [
            'Xarxa de Dipòsits Fiscals i Duaners (DDA) amb consolidació i picking capil·lar LTL frigorífic a 15°C',
            'Trànsit terrestre UE en 48–72h i rutes oceàniques regulars de 28–34 dies (Port de Barcelona – Yokohama/Tòquio)',
            'Liquidació d’aranzels, accises nacionals i IVA en modalitat DDP o lliurament directe DAP/CIF per a importadors',
            'Intercanvi documental EDI / Packing List valorat multidivisa (EUR/USD/JPY) i kits tècnics de tast',
          ],
          specs: [
            { label: 'Lead Time (UE / Mar)', value: '48–72h UE / 28–34d Àsia' },
            { label: 'Modalitat estoc', value: 'Dipòsit Fiscal DDA · Cross-Dock' },
            { label: 'Lliurament B2B', value: 'LTL Frigo 15°C (1 caix.–FCL)' },
            { label: 'Incoterms & Divises', value: 'DDP / DAP · EUR, USD, JPY' },
          ],
        },
      ],
    },
    about: {
      kicker: 'El Territori & La Nostra Història · Des de 1910',
      titleLine1: 'Arrels a Vandellòs, El Baix Camp.',
      titleAccent: 'Projecció en les taules més nobles del món.',
      p1: 'Fundada l’any 1910 a la masia familiar de Can Mariana, entre les muntanyes mediterrànies de Vandellòs i la Serra de Llaberia, la nostra casa custodia una recepta centenària que honora la terra catalana en cada ampolla.',
      p2: 'La nit màgica de Sant Joan recollim a mà les nous verdes tendres i fins a 48 plantes aromàtiques del nostre entorn —marialluïsa, timó llimoner, sàlvia, sajolida i flor de saüc— per deixar-les reposar 40 dies i 40 nits a sol i serena abans de madurar en roure centenari.',
      p3: 'El Drac tradicional que corona la nostra R i les quatre barres de la Senyera simbolitzen aquesta força intacta: portem el caràcter genuí de Catalunya des del Port de Tarragona i Barcelona fins als cellers més exigents del planeta.',
      imageAlt: 'Muntanyes de Vandellòs, Serra de Llaberia i paisatge del Baix Camp',
      crestSubtitle: 'Emblema Tradicional de la Casa',
      crestDesc: 'Custòdia ancestral del bosc mediterrani i la recepta de 1910 a través de quatre generacions.',
      pillars: [
        { title: 'Collita de Sant Joan', desc: 'Nous verdes i herbes silvestres de la Serra de Llaberia.' },
        { title: '40 Dies a Sol i Serena', desc: 'Maceració solar sota el cel clar i la marinada del Baix Camp.' },
        { title: 'Pont Tarragona – Món', desc: 'Logística refrigerada certificada cap a +28 mercats.' },
      ],
    },
    blog: {
      kicker: 'Cròniques de Can Mariana',
      title: 'Quadern de Territori, Tradició i Comerç Exterior',
      subtitle:
        'Reflexions sobre la cultura botànica del Baix Camp, la simbologia del Drac i els estàndards tècnics de la logística internacional de begudes d’autor.',
      readArticle: 'Llegir crònica',
      authorPrefix: 'Signat per',
      editorialNoteTitle: 'Nota del Departament d’Exportació',
      editorialNoteBody:
        'Necessiteu documentació tècnica, fitxes de duanes o mostres per a una carta de vins i licors? Contacteu amb la nostra oficina de Vandellòs o Barcelona.',
      closeBtn: 'Tancar lectura',
      posts: [
        {
          id: 'simbologia-drac-can-mariana',
          title: 'El Drac de Can Mariana: Tradició i custòdia de la terra',
          date: '12 Novembre 2026',
          readTime: '4 min',
          category: 'Tradició & Història',
          excerpt:
            'Per què un drac alat entrellaça la R de Ratafina? El vincle entre la llegenda de Sant Jordi, les serralades de Vandellòs i la recepta de 1910.',
          content: [
            'En la tradició catalana, el drac és el guardià noble dels tresors de la natura. A Can Mariana, la lletra R s’entrellaça amb el drac com a tribut a les serralades escarpades de Vandellòs i a la tenacitat de la nostra família.',
            'Tant a l’etiqueta Vintage de pergamí com a la Gran Reserva Drac Negre, el drac i la Senyera reafirmen el compromís de mantenir intacta l’elaboració artesanal de 1910.',
          ],
          author: 'Eudald Mariana i Puig · 4a Generació',
        },
        {
          id: 'nit-sant-joan-herbes-remeieres',
          title: 'La Nit de Sant Joan a Vandellòs: Nous verdes i 48 botànics',
          date: '24 Juny 2026',
          readTime: '5 min',
          category: 'Cultura & Territori',
          excerpt:
            'Quan el solstici d’estiu desperta la Serra de Llaberia i les garrafes de vidre comencen els 40 dies a sol i serena.',
          content: [
            'Les nous verdes s’han de collir quan encara es poden travessar amb una agulla, coincidint amb el solstici de Sant Joan. A primera hora del matí, s’uneixen al romaní, el timó, la marialluïsa i la flor de saüc.',
            'L’alternança entre el sol intens de juliol i la marinada nocturna del Baix Camp extreu la riquesa aromàtica sense processos químics.',
          ],
          author: 'Jordi Colomer i Mas · Mestre Destil·lador',
        },
        {
          id: 'cadena-fred-exportacio-licors',
          title: 'Transportar l’aroma intacta: Cadena de fred a 15°C cap al món',
          date: '18 Agost 2026',
          readTime: '6 min',
          category: 'Logística & Exportació',
          excerpt:
            'Per què la ratafia d’autor requereix contenidors reefer climatitzats des del Port de Tarragona i Barcelona fins a Tòquio o Nova York.',
          content: [
            'Una ratafia artesana és una maceració viva rica en polifenols i olis essencials. En contenidors convencionals, la calor oceànica pot degradar-ne la finesa floral.',
            'Per això operem exclusivament amb contenidors reefer a 14°C–16°C sensoritzats, preservant la frescor original del celler de Vandellòs en cada copa servida a l’estranger.',
          ],
          author: 'Clara Puigdevall · Operacions Internacionals',
        },
      ],
    },
    contact: {
      kicker: 'Atenció Directa B2B & Comerç Exterior',
      title: 'Contacte i Sol·licituds Operatives',
      subtitle:
        'Connecteu amb la nostra masia destil·leria a Vandellòs (El Baix Camp) o amb la delegació portuària de la ZAL 2 a Barcelona. Resposta garantida en menys de 24 hores feineres.',
      office1Title: 'Seu Central & Celler Històric (Des de 1910)',
      office1Sub: 'Masia Can Mariana · Vandellòs',
      office2Title: 'Delegació Portuària & Dipòsit Fiscal',
      office2Sub: 'ZAL 2 · Port de Barcelona',
      hoursTitle: 'Horari d’Atenció i Expedicions',
      hoursLine1: 'Dilluns a Divendres: 08:00h – 18:30h CET',
      hoursLine2: 'Despatx duaner i càrrega refrigerada: Operatiu 24/7',
      formTitle: 'Formulari de Consulta Operativa',
      formSub: 'Indiqueu les vostres dades corporatives per rebre proposta logística o oferta comercial.',
      opTypeLabel: 'Àmbit de l’operació',
      opTypes: [
        { value: 'cotitzacio-logistica', label: 'Cotització de Fret Refrigerat (Port de Tarragona / Barcelona)' },
        { value: 'exportacio-ratafia', label: 'Importació d’Ampolles Ratafina de Can Mariana' },
        { value: 'comanda-horeca', label: 'Subministrament B2B per a Canal Horeca i Restauració' },
        { value: 'mostres-sommeliers', label: 'Kit de Mostres Tècniques per a Sommeliers' },
        { value: 'assessorament-duaner', label: 'Assessorament Duaner (EMCS, DUA, FDA)' },
      ],
      nameLabel: 'Nom i Cognoms',
      namePlaceholder: 'Ex: Montserrat Puig i Bosch',
      companyLabel: 'Empresa / Restaurant',
      companyPlaceholder: 'Ex: Maison Gourmet Paris SARL',
      emailLabel: 'Correu Electrònic Corporatiu',
      emailPlaceholder: 'nom@empresa.com',
      messageLabel: 'Consulta Operativa',
      messagePlaceholder:
        'Detalleu el port o ciutat de destí, volum estimat d’ampolles o palets, requisits tèrmics o dubtes sobre despatxos...',
      prefillPrefix: 'Sol·licitud sobre',
      submitBtn: 'Trametre Consulta Operativa',
      submittingBtn: 'Registrant sol·licitud...',
      gdprNote: 'Tractament confidencial de dades comercials conforme al RGPD.',
      errName: 'Introduïu el vostre nom complet.',
      errCompany: 'Indiqueu el nom de l’empresa o organització.',
      errEmailReq: 'El correu electrònic és obligatori.',
      errEmailFmt: 'Introduïu un correu electrònic vàlid.',
      errMsg: 'Descriviu la consulta operativa (mínim 10 caràcters).',
      successTag: 'Referència d’Expedient',
      successTitle: 'Consulta operativa registrada',
      successBody1: 'Gràcies,',
      successBody2:
        'El nostre equip d’exportació revisarà la sol·licitud i us respondrà en menys de 24 hores al correu',
      successDateLabel: 'Data d’entrada',
      successOpLabel: 'Tipus d’operació',
      resetBtn: 'Enviar una altra consulta',
    },
    quote: {
      title: 'Cotitzador Logístic Internacional',
      subtitle: 'Simulació orientativa de fret refrigerat i gestió duanera des de Catalunya',
      preselected: 'Producte o servei seleccionat:',
      originLabel: 'Hub d’Origen',
      origins: [
        'Masia Can Mariana (Vandellòs, El Baix Camp)',
        'Port de Tarragona / Aeroport de Reus (Costa Daurada)',
        'Port de Barcelona (Terminal ZAL 2)',
      ],
      destLabel: 'Destinació Internacional',
      dests: [
        'França · París / Lió (UE)',
        'Itàlia · Milà / Roma (UE)',
        'Regne Unit · Port de Felixstowe (Londres)',
        'EUA · Port de Nova York / Newark',
        'Japó · Port de Tòquio (NRT/HND)',
        'Singapur · Jurong Port Terminal',
      ],
      volumeLabel: 'Volum de Càrrega (Palets Europeus)',
      palletsUnit: 'palets',
      bottlesUnit: 'ampolles de 70 cl',
      scale1: '1 Palet (540 amp.)',
      scale2: '10 Palets (Grupelatge)',
      scale3: '20 Palets (Contenidor FCL)',
      incotermLabel: 'Incoterm 2020',
      incoterms: [
        { value: 'CIF', label: 'CIF (Cost, assegurança i fret fins a port)' },
        { value: 'DAP', label: 'DAP (Lliurat al magatzem de destí)' },
        { value: 'DDP', label: 'DDP (Aranzels i impostos inclosos)' },
        { value: 'FOB', label: 'FOB (A bord al Port de Barcelona/Tarragona)' },
      ],
      reeferTitle: 'Cadena de Fred 14°C – 16°C',
      reeferSub: 'Contenidor Reefer sensoritzat obligatori',
      reeferIncluded: 'Inclòs sempre',
      transitLabel: 'Trànsit estimat:',
      transitEU: '48 – 72 hores terrestres',
      transitSea: '18 – 24 dies marítims',
      costLabel: 'Cost logístic orientatiu:',
      costNote: 'Sense impostos especials locals de destí',
      perBottle: '/ ampolla',
      cancelBtn: 'Cancel·lar',
      submitBtn: 'Sol·licitar Cotització Formal',
      generatingBtn: 'Preparant expedient...',
    },
    cart: {
      title: 'La Vostra Comanda B2B / Gurmet',
      subtitle: 'Selecció directa des del celler de Masia Can Mariana',
      emptyTitle: 'La comanda és buida',
      emptyDesc: 'Afegiu qualsevol de les nostres edicions oficials per sol·licitar reserva o expedició.',
      exploreBtn: 'Veure Col·lecció',
      subtotalLabel: 'Subtotal estimat (Ex-Works Vandellòs)',
      shippingNote: 'S’aplicaran tarifes de transport refrigerat segons destí.',
      removeBtn: 'Eliminar',
      checkoutBtn: 'Confirmar Reserva i Cotitzar Enviament',
      clearBtn: 'Buidar comanda',
      orderConfirmedTitle: 'Reserva transferida al formulari!',
      orderConfirmedDesc: 'Completeu les vostres dades de contacte per tancar l’expedient.',
    },
    footer: {
      studentTitle: 'Avís Acadèmic i Legal de Projecte Estudiantil',
      studentBody:
        'Aquesta és una web de prova generada exclusivament en l’àmbit estudiantil amb finalitats docents i formatives. Totes les marques, operacions logístiques, contractes i tarifes tenen caràcter fictici.',
      brandDesc:
        'Licor tradicional català custodiat pel Drac i la Senyera. Elaborat a Vandellòs (El Baix Camp) des de 1910 i exportat a temperatura controlada arreu del món.',
      locationLine: 'Vandellòs · El Baix Camp · Catalunya',
      navTitle: 'Navegació',
      hubsTitle: 'Seus i Hubs',
      legalTitle: 'Marc Legal Fictici',
      legalLinks: {
        avis: 'Avís Legal',
        privacitat: 'Política de Privacitat (RGPD)',
        cookies: 'Política de Cookies',
        incoterms: 'Condicions Incoterms 2020',
      },
      copyright: 'Tots els drets reservats · Projecte estudiantil.',
      bottomOrigin: 'Producte de Catalunya · Des de 1910',
    },
    legal: {
      reminder: 'Recordatori: documentació fictícia de mostra per a ús exclusivament acadèmic.',
      closeBtn: 'D’acord, tancar',
      docs: {
        avis: {
          title: 'Avís Legal (Document Fictici Estudiantil)',
          tag: 'Informació General',
          body: [
            'Aquest lloc web és un prototip educatiu creat exclusivament en l’àmbit estudiantil per a pràctiques de disseny web i comerç internacional.',
            'Totes les referències a Ratafina de Can Mariana S.L., el CIF B-17984421, preus i rutes d’exportació són fictícies.',
          ],
        },
        privacitat: {
          title: 'Política de Privacitat (Simulada)',
          tag: 'RGPD (UE 2016/679)',
          body: [
            'Cap dada introduïda en aquest entorn de demostració s’emmagatzema en bases de dades reals ni es cedeix a tercers.',
            'Els formularis operen únicament al navegador local per validar la interacció d’usuari.',
          ],
        },
        cookies: {
          title: 'Política de Cookies (Fictícia)',
          tag: 'Directiva ePrivacy',
          body: [
            'Aquest prototip només empra emmagatzematge tècnic essencial de sessió per recordar l’idioma i la selecció de comanda.',
            'No s’utilitzen cookies publicitàries ni de seguiment.',
          ],
        },
        incoterms: {
          title: 'Condicions d’Exportació (Incoterms 2020)',
          tag: 'Marc de Comerç Exterior',
          body: [
            'Les simulacions de comerç exterior s’estructuren segons les regles ICC Incoterms 2020 (FOB, CIF, DAP, DDP) i el sistema europeu d’accises EMCS.',
          ],
        },
      },
    },
  },

  en: {
    nav: {
      inici: 'Home',
      serveis: 'Collection & Services',
      quisom: 'Heritage',
      blog: 'Journal',
      tracking: 'Tracking',
      contacte: 'Contact',
      quoteCta: 'Request Quote',
      cartLabel: 'Order',
      brandSubline: 'CATALAN LIQUEUR',
      mobileTagline: 'Can Mariana (Vandellòs) · Export Desk: +34 977 82 44 22',
    },
    hero: {
      originKicker: 'Masia Can Mariana · Vandellòs, El Baix Camp · Est. 1910',
      heritageLine: 'Haute Catalan Liqueur & Global Cold-Chain Logistics',
      headlinePrefix: 'Catalonia’s traditional spirit, delivered worldwide:',
      headlineAccent: 'Ratafina de Can Mariana',
      headlineSuffix: 'and precision international trade.',
      subtitle:
        'Since 1910, we have crafted Catalonia’s finest walnut liqueur in Vandellòs using hand-picked green walnuts harvested on St. John’s Eve and aged 40 days under sun and night dew. Guarded by the Dragon and Four Bars, we pair artisanal heritage with 15°C reefer logistics and seamless customs clearance.',
      primaryCta: 'Request Quote',
      secondaryCta: 'Explore Services',
      trust1: 'EMCS excise compliance & batch traceability',
      trust2: 'Telemetry-monitored 14°C – 16°C reefer containers',
      showcaseTitle: 'Cellar Collection · Official Editions',
      tabDrac: 'Black Dragon Gran Reserva',
      tabTradicio: 'Classic Tradition',
      viewArt: 'Inspect Traditional Label',
      dracTitle: 'Black Dragon Gran Reserva · 31% ABV',
      dracSub: '36 months in centenary oak casks · Est. 1910',
      tradicioTitle: 'Classic Tradition · 28% ABV',
      tradicioSub: '40 days Sol i Serena · Catalan red wax seal',
      footerNote: 'Crowned by the Catalan Dragon & Senyera Crest',
      metrics: {
        val1: 'Est. 1910',
        label1: 'Masia Can Mariana',
        desc1: 'Four generations in Vandellòs (El Baix Camp).',
        val2: '40 Days',
        label2: 'Sol i Serena',
        desc2: 'Outdoor solar & night-dew maceration.',
        val3: '14°C – 16°C',
        label3: 'Reefer Cold Chain',
        desc3: 'Unbroken thermal protection to final port.',
        val4: '+28 Countries',
        label4: 'Global Export',
        desc4: 'Port of Tarragona & Barcelona ZAL 2 hubs.',
      },
    },
    catalog: {
      kicker: 'Gourmet Editions & Direct B2B Allocation',
      title: 'The Can Mariana Ratafia Collection',
      subtitle:
        'Three signature expressions from our Vandellòs estate. Dressed in embossed gold, archival parchment, and charred oak presentation cases for Michelin dining rooms and luxury importers.',
      b2bNote: 'B2B hospitality & export pricing · Available by single presentation or 6-bottle cases.',
      requestPriceList: 'Request Export Price List',
      agingLabel: 'Maturation',
      botanicalsLabel: 'Botanicals',
      herbsUnit: 'wild herbs & walnuts',
      b2bPriceLabel: 'B2B Rate',
      retailLabel: 'Suggested RRP',
      tastingSheetBtn: 'Tasting Sheet',
      addToCartBtn: 'Add to Order',
      addedFeedback: 'Added',
      viewArtBtn: 'Zoom',
      tastingModalHeading: 'Master Distiller Tasting Notes',
      botanicalsHeading: 'Botanicals Harvested in Baix Camp & Serra de Llaberia',
      pairingHeading: 'Recommended Pairings',
      originLabel: 'Origin',
      abvLabel: 'Strength',
      closeBtn: 'Close',
      requestSampleBtn: 'Request B2B Sample',
      items: [
        {
          id: 'ratafina-can-mariana-gran-reserva-drac',
          name: 'Ratafina de Can Mariana · Black Dragon Gran Reserva',
          edition: 'Black & Gold Traditional Edition · Est. 1910',
          alcoholPercent: 31,
          aging: '36 months in centenary oak casks',
          volume: '70 cl',
          priceB2B: '€26.50 / btl.',
          unitPriceNum: 26.5,
          priceRetail: '€52.00',
          description:
            'Our cellar’s crowning reserve. Bearing the traditional Dragon, St. George’s Cross, and golden Catalan bars, aged three years in centenary oak. Deep notes of roasted Baix Camp walnut, dark cacao, dried figs, and noble oak.',
          herbsCount: 48,
          tastingNotes: [
            'Deep burnished amber with antique gold highlights',
            'Toasted oak, carob, espresso bean, and Ceylon cinnamon',
            'Long velvety finish with wild Mediterranean rosemary',
          ],
          pairing: [
            '85% Agramunt dark chocolate with sea salt',
            'Artisanal mountain blue cheeses',
          ],
          botanicals: [
            'St. John’s Eve green walnuts from Vandellòs',
            'St. John’s wort',
            'Lemon verbena',
            'Star anise',
            'Mountain sage & savory',
            'Ceylon cinnamon bark',
          ],
          origin: 'Masia Can Mariana, Vandellòs (El Baix Camp, Catalonia)',
          image: GRAN_RESERVA_DRAC_IMAGE,
          labelArt: ETIQUETA_HERALDICA_DRAC,
        },
        {
          id: 'ratafina-can-mariana-tradicio-vintage',
          name: 'Ratafina de Can Mariana · Classic Tradition',
          edition: 'Illustrated Parchment & Red Wax Seal · 1910 Recipe',
          alcoholPercent: 28,
          aging: '18 months Sol i Serena & wooden vat rest',
          volume: '70 cl',
          priceB2B: '€16.20 / btl.',
          unitPriceNum: 16.2,
          priceRetail: '€32.50',
          description:
            'The quintessential Catalan digestif. Presented with an archival parchment case adorned with the knight’s helm, golden dragon crest, St. George’s Cross, and a hand-stamped crimson wax seal.',
          herbsCount: 42,
          tastingNotes: [
            'Vibrant bouquet of green walnut and crushed fresh herbs',
            'Floral hints of elderflower, lemon balm, and wild thyme',
            'Silky, warming palate with balanced herbal complexity',
          ],
          pairing: [
            'Roasted Baix Camp almond & hazelnut carquinyolis',
            'Caramelized Crema Catalana',
          ],
          botanicals: [
            'Green St. John’s Eve walnuts',
            'Serra de Llaberia lemon thyme',
            'Vandellòs mountain elderflower',
            'Pennyroyal & peppermint',
            'Coriander & bitter orange peel',
          ],
          origin: 'Serra de Llaberia & Vandellòs (El Baix Camp)',
          image: TRADICIO_CLASSICA_IMAGE,
          labelArt: ETIQUETA_VINTAGE,
        },
        {
          id: 'ratafina-can-mariana-seleccio-drac-b2b',
          name: 'Ratafina de Can Mariana · Special Wooden Case Edition',
          edition: 'Pyrographed Dark Oak Case · Collector & Export Allocation',
          alcoholPercent: 30,
          aging: 'Numbered batch with export thermal certification',
          volume: 'Bottle + Oak Case (70 cl)',
          priceB2B: '€34.00 / case',
          unitPriceNum: 34.0,
          priceRetail: '€68.00',
          description:
            'Collector and executive presentation housed in a dark stained oak box branded with the Can Mariana Dragon crest. Tailored for luxury gifting, fine-food boutiques, and flagship sommelier lists.',
          herbsCount: 48,
          tastingNotes: [
            'Structured mahogany body with radiant clarity',
            'Harmonious interplay of warm spices and young walnut',
            'Ocean-grade thermal protective packaging',
          ],
          pairing: [
            'Haute patisserie and fine chocolate pairings',
            'Private tastings and diplomatic gifting',
          ],
          botanicals: [
            'Complete 48-botanical Baix Camp infusion',
            'Vandellòs mountain walnuts',
          ],
          origin: 'Masia Can Mariana & Port of Barcelona ZAL 2',
          image: CAIXA_FUSTA_IMAGE,
          labelArt: CAIXA_FUSTA_IMAGE,
        },
      ],
    },
    services: {
      kicker: 'Logistics Operations & Foreign Trade',
      title: 'Three Concrete Export Logistics Products',
      subtitle:
        'Precision foreign trade and cold-chain engineering: bridging Vandellòs estate production with EUR-EPAL palletization, EMCS duty-suspended reefer freight, and bonded fiscal distribution.',
      servicePrefix: 'LOGISTICS PROD.',
      techRefLabel: 'Internal Ref.',
      customsLabel: 'TARIC / Standard',
      highlightsLabel: 'Technical Operational Specifications',
      detailsBtn: 'Technical Sheet',
      quoteBtn: 'Quote',
      modalSpecsTitle: 'International Trade Technical Parameters',
      modalReqsTitle: 'Regulatory, customs, and stowage protocols included',
      requestOpBtn: 'Request Operation',
      items: [
        {
          id: 'ratafia-reserva-export',
          number: '01',
          technicalRef: 'CM-LOG-01 · EXP-PACK',
          customsCode: 'TARIC 2208.70.10 · GS1-128',
          title: 'Export Conditioning, EUR Palletization & Regulatory Compliance',
          shortDesc:
            'Export lot conditioning under TARIC 2208.70.10, EUR-EPAL (1200×800 mm) palletization, ISTA-3A packaging, and EU, US FDA/TTB & Japan labeling.',
          fullDesc:
            'Origin logistics product executed at our Vandellòs bottling plant. Every bottle of Can Mariana ratafia (40-day Sol i Serena maceration and up to 36 months oak maturation) is packed in 6-unit reinforced cartons with ISTA-3A cellular dividers, edge-protected thermal shrink wrap, and GS1-128 / SSCC logistics barcode traceability.',
          image: SERVICE_1_IMAGE,
          badge: 'Load Unit & Compliance',
          features: [
            'Certified EUR-EPAL palletization (1200×800×1420 mm): 4 layers × 15 cases (60 cases / 360 bottles · ~680 kg gross)',
            'Customs classification TARIC 2208.70.10 (liqueurs 28%–31% vol. in containers ≤ 2L)',
            'Multi-market compliant labeling: EU Reg. 1169/2011, US TTB/COLA & FDA, and Japan JFIR standards',
            'Issuance of non-preferential Certificate of Origin, lab oenological report & SSCC batch traceability',
          ],
          specs: [
            { label: 'Unit Load', value: 'EUR-EPAL 1200×800 mm (680 kg)' },
            { label: 'TARIC Code', value: '2208.70.10 (28%–31% vol.)' },
            { label: 'Packaging', value: 'ISTA-3A · Edgeboard + GS1-128' },
            { label: 'Compliance', value: 'EU 1169/2011 · TTB · JFIR' },
          ],
        },
        {
          id: 'logistica-cadena-fred',
          number: '02',
          technicalRef: 'CM-LOG-02 · RFR-EMCS',
          customsCode: 'ISO 1AAA Reefer · EMCS / e-AD',
          title: '15°C Maritime Reefer Freight & Excise Customs Engineering',
          shortDesc:
            'Ocean freight in 20’ / 40’ High Cube Reefer containers (14°C–16°C) with EN 12830 telemetry, EMCS (e-AD) duty-suspended transit, SAD 1000 & Clean B/L.',
          fullDesc:
            'End-to-end temperature-controlled international freight and excise tax engineering. Shipped exclusively in ISO Reefer containers stabilized at 14.0°C–16.0°C (±0.3°C · 65% RH) under Institute Cargo Clauses (A) all-risk coverage from Port of Tarragona and Barcelona ZAL 2.',
          image: SERVICE_2_IMAGE,
          badge: 'FCL / LCL Reefer & Customs',
          features: [
            'ISO 1AAA 20’RF (11 EUR pallets) & 40’HCRF (23 EUR pallets) reefers at 14°C–16°C / 65% RH with EN 12830 IoT loggers',
            'Duty-suspended excise movement under CAE authorization via EMCS / e-AD with ARC tracking',
            'Full export SAD clearance (Regime 1000), Clean On Board Bill of Lading (B/L) & EUR-1 / REX origin statements',
            'All-risk Institute Cargo Clauses (A) coverage across Incoterms® 2020 (EXW, FCA, FOB, CIF, DDP)',
          ],
          specs: [
            { label: 'Thermal Control', value: '14°C–16°C (±0.3°C · 65% RH)' },
            { label: 'FCL Capacity', value: '11 EUR (20’RF) / 23 EUR (40’HC)' },
            { label: 'Excise & Customs', value: 'CAE · EMCS (ARC) · SAD 1000' },
            { label: 'Hubs & Insurance', value: 'BCN ZAL2 / TGN · ICC (A)' },
          ],
        },
        {
          id: 'distribucio-horeca-b2b',
          number: '03',
          technicalRef: 'CM-LOG-03 · DDA-B2B',
          customsCode: 'Incoterms® DDP/DAP · Bonded DDA',
          title: 'Bonded Warehouse (DDA) Cross-Docking & Global B2B Distribution',
          shortDesc:
            'Strategic buffer stock in European bonded warehouses and overseas hubs enabling 48–72h refrigerated LTL EU dispatch and turnkey DDP delivery.',
          fullDesc:
            'Capillary B2B distribution architecture serving licensed importers and Michelin-starred dining across 28+ countries. Bonded warehouse cross-docking in Paris-Rungis, Milan, Rotterdam, London, Yokohama, and Newark defers excise duty settlement until final market release.',
          image: SERVICE_3_IMAGE,
          badge: 'Bonded Stock & LTL 15°C',
          features: [
            'Network of Bonded Tax Warehouses (DDA) with 15°C temperature-controlled LTL picking & consolidation',
            '48–72h EU road transit and regular 28–34 day ocean sailings (Port of Barcelona – Yokohama/Tokyo)',
            'Turnkey DDP customs, national excise & VAT clearance or direct DAP/CIF allocation for licensed importers',
            'EDI integration, multi-currency commercial Packing Lists (EUR/USD/JPY) & technical sommelier sample kits',
          ],
          specs: [
            { label: 'Lead Time', value: '48–72h EU / 28–34d Asia Sea' },
            { label: 'Stock Regime', value: 'Bonded DDA · Cross-Docking' },
            { label: 'B2B Dispatch', value: 'LTL Frigo 15°C (1 case–FCL)' },
            { label: 'Incoterms / FX', value: 'DDP / DAP · EUR, USD, JPY' },
          ],
        },
      ],
    },
    about: {
      kicker: 'Territory & Heritage · Est. 1910',
      titleLine1: 'Rooted in Vandellòs, El Baix Camp.',
      titleAccent: 'Poured at the world’s finest tables.',
      p1: 'Founded in 1910 at the historic Masia Can Mariana, nestled between the coastal ranges of Vandellòs and Serra de Llaberia, our family house has safeguarded a century-old recipe that honors Catalonia in every drop.',
      p2: 'Every St. John’s Eve, we gather tender green walnuts and up to 48 wild Mediterranean botanicals—lemon verbena, lemon thyme, sage, savory, and elderflower—steeping them for 40 days and 40 nights under sun and dew before resting in centenary oak.',
      p3: 'The traditional Dragon crowning our R and the four crimson bars of the Catalan Senyera embody this unbroken pledge: carrying authentic Catalan character from Port of Tarragona and Barcelona to discerning cellars worldwide.',
      imageAlt: 'Mountains of Vandellòs, Serra de Llaberia, and Baix Camp landscape',
      crestSubtitle: 'Traditional House Emblem',
      crestDesc: 'Ancestral guardian of our Mediterranean forests and the 1910 recipe across four generations.',
      pillars: [
        { title: 'St. John’s Harvest', desc: 'Green walnuts and wild herbs from Serra de Llaberia.' },
        { title: '40 Days Sol i Serena', desc: 'Natural outdoor maceration under the Baix Camp breeze.' },
        { title: 'Tarragona to the World', desc: 'Certified cold-chain logistics to 28+ markets.' },
      ],
    },
    blog: {
      kicker: 'Can Mariana Chronicles',
      title: 'Journal of Territory, Tradition & Global Trade',
      subtitle:
        'Essays on Baix Camp botanical culture, the symbolism of our Dragon crest, and technical standards in international craft-spirits logistics.',
      readArticle: 'Read chronicle',
      authorPrefix: 'Written by',
      editorialNoteTitle: 'Export Desk Note',
      editorialNoteBody:
        'Need customs documentation, ABV certificates, or sommelier tasting samples? Reach our Vandellòs estate or Barcelona port office via the contact form.',
      closeBtn: 'Close article',
      posts: [
        {
          id: 'simbologia-drac-can-mariana',
          title: 'The Dragon of Can Mariana: Tradition & Custody of the Land',
          date: '12 November 2026',
          readTime: '4 min',
          category: 'Tradition & History',
          excerpt:
            'Why a winged dragon entwines the R of Ratafina: the ancestral bond between St. George’s legend, Vandellòs peaks, and our 1910 recipe.',
          content: [
            'In Catalan tradition, the dragon is the noble custodian of nature’s rarest treasures. At Can Mariana, our intertwined R honors the rugged ridges of Vandellòs and four generations of family stewardship.',
            'Across both our Vintage Parchment and Black Dragon Gran Reserva labels, the Dragon and Senyera stand as our seal against industrial shortcuts.',
          ],
          author: 'Eudald Mariana i Puig · 4th Generation',
        },
        {
          id: 'nit-sant-joan-herbes-remeieres',
          title: 'St. John’s Eve in Vandellòs: Green Walnuts & 48 Wild Botanicals',
          date: '24 June 2026',
          readTime: '5 min',
          category: 'Culture & Territory',
          excerpt:
            'At the summer solstice in Serra de Llaberia, glass demijohns begin their 40-day cycle under Mediterranean sun and sea dew.',
          content: [
            'Green walnuts must be picked before their inner shell hardens—precisely on June 24th. At dawn they join wild thyme, lemon verbena, sage, and elderflower.',
            'The contrast between July sunlight and coastal night air extracts pure essential oils naturally.',
          ],
          author: 'Jordi Colomer i Mas · Master Distiller',
        },
        {
          id: 'cadena-fred-exportacio-licors',
          title: 'Shipping Aroma Intact: 15°C Cold-Chain Logistics Worldwide',
          date: '18 August 2026',
          readTime: '6 min',
          category: 'Logistics & Export',
          excerpt:
            'Why artisanal ratafia demands temperature-controlled reefer containers from Tarragona and Barcelona to Tokyo and New York.',
          content: [
            'Craft ratafia is a living botanical infusion rich in polyphenols. Standard dry containers crossing equatorial waters easily exceed 50°C, dulling delicate aromatics.',
            'Our sensorized 14°C–16°C reefer lanes guarantee that every glass poured abroad tastes identical to our cellar in Vandellòs.',
          ],
          author: 'Clara Puigdevall · International Operations',
        },
      ],
    },
    contact: {
      kicker: 'Direct B2B & Export Desk',
      title: 'Contact & Operational Inquiries',
      subtitle:
        'Connect directly with our Vandellòs estate distillery (El Baix Camp) or our Barcelona ZAL 2 port office. Guaranteed response within 24 business hours.',
      office1Title: 'Headquarters & Historic Distillery (Est. 1910)',
      office1Sub: 'Masia Can Mariana · Vandellòs',
      office2Title: 'Port Office & Bonded Warehouse',
      office2Sub: 'ZAL 2 · Port of Barcelona',
      hoursTitle: 'Office & Dispatch Hours',
      hoursLine1: 'Monday to Friday: 08:00 – 18:30 CET',
      hoursLine2: 'Customs clearance & cold-chain dispatch: 24/7 active',
      formTitle: 'Operational Inquiry Form',
      formSub: 'Provide your corporate details to receive a tailored logistics quote or trade allocation.',
      opTypeLabel: 'Operation Scope',
      opTypes: [
        { value: 'cotitzacio-logistica', label: 'Refrigerated Freight Quote (Port of Tarragona / Barcelona)' },
        { value: 'exportacio-ratafia', label: 'International Import of Ratafina de Can Mariana' },
        { value: 'comanda-horeca', label: 'B2B Supply for Fine Dining & Horeca' },
        { value: 'mostres-sommeliers', label: 'Sommelier Technical Sample Kit' },
        { value: 'assessorament-duaner', label: 'Excise & Customs Advisory (EMCS, SAD, FDA)' },
      ],
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Montserrat Puig i Bosch',
      companyLabel: 'Company / Restaurant',
      companyPlaceholder: 'e.g. Maison Gourmet London Ltd',
      emailLabel: 'Corporate Email',
      emailPlaceholder: 'name@company.com',
      messageLabel: 'Operational Inquiry',
      messagePlaceholder:
        'Specify destination port or city, estimated bottles or pallets, temperature requirements, or customs questions...',
      prefillPrefix: 'Inquiry regarding',
      submitBtn: 'Submit Operational Inquiry',
      submittingBtn: 'Registering inquiry...',
      gdprNote: 'Confidential handling of trade data in compliance with EU GDPR.',
      errName: 'Please enter your full name.',
      errCompany: 'Please enter your company or organization name.',
      errEmailReq: 'Corporate email is required.',
      errEmailFmt: 'Please enter a valid email address.',
      errMsg: 'Please describe your operational inquiry (minimum 10 characters).',
      successTag: 'File Reference',
      successTitle: 'Operational inquiry received',
      successBody1: 'Thank you,',
      successBody2: 'Our export desk will review your request and reply within 24 hours at',
      successDateLabel: 'Timestamp',
      successOpLabel: 'Operation type',
      resetBtn: 'Send another inquiry',
    },
    quote: {
      title: 'International Logistics Calculator',
      subtitle: 'Instant refrigerated freight and customs estimate from Catalonia',
      preselected: 'Selected product or service:',
      originLabel: 'Origin Hub',
      origins: [
        'Masia Can Mariana (Vandellòs, El Baix Camp)',
        'Port of Tarragona / Reus Airport (Costa Daurada)',
        'Port of Barcelona (ZAL 2 Terminal)',
      ],
      destLabel: 'International Destination',
      dests: [
        'France · Paris / Lyon (EU)',
        'Italy · Milan / Rome (EU)',
        'United Kingdom · Port of Felixstowe (London)',
        'USA · Port of New York / Newark',
        'Japan · Port of Tokyo (NRT/HND)',
        'Singapore · Jurong Port Terminal',
      ],
      volumeLabel: 'Cargo Volume (Euro Pallets)',
      palletsUnit: 'pallets',
      bottlesUnit: '70 cl bottles',
      scale1: '1 Pallet (540 btl.)',
      scale2: '10 Pallets (LCL)',
      scale3: '20 Pallets (Full FCL)',
      incotermLabel: 'Incoterm 2020',
      incoterms: [
        { value: 'CIF', label: 'CIF (Cost, Insurance & Freight to destination port)' },
        { value: 'DAP', label: 'DAP (Delivered at destination warehouse)' },
        { value: 'DDP', label: 'DDP (Delivered Duty Paid)' },
        { value: 'FOB', label: 'FOB (Free on Board Barcelona/Tarragona)' },
      ],
      reeferTitle: '14°C – 16°C Cold Chain',
      reeferSub: 'Mandatory sensorized Reefer container',
      reeferIncluded: 'Always included',
      transitLabel: 'Estimated transit:',
      transitEU: '48 – 72 hours overland',
      transitSea: '18 – 24 days ocean freight',
      costLabel: 'Indicative logistics cost:',
      costNote: 'Excludes local destination excise duties',
      perBottle: '/ bottle',
      cancelBtn: 'Cancel',
      submitBtn: 'Request Formal Quote',
      generatingBtn: 'Preparing file...',
    },
    cart: {
      title: 'Your B2B / Gourmet Order',
      subtitle: 'Direct cellar allocation from Masia Can Mariana',
      emptyTitle: 'Your order is empty',
      emptyDesc: 'Add any of our official editions to reserve stock or request refrigerated shipping.',
      exploreBtn: 'Browse Collection',
      subtotalLabel: 'Estimated Subtotal (Ex-Works Vandellòs)',
      shippingNote: 'Cold-chain freight will be quoted according to destination.',
      removeBtn: 'Remove',
      checkoutBtn: 'Confirm Reservation & Quote Shipping',
      clearBtn: 'Clear order',
      orderConfirmedTitle: 'Reservation transferred to form!',
      orderConfirmedDesc: 'Complete your contact details below to finalize.',
    },
    footer: {
      studentTitle: 'Academic & Student Project Notice',
      studentBody:
        'This is a test website created exclusively in an academic student context for web design and international trade learning. All brands, freight routes, contracts, and prices are fictitious.',
      brandDesc:
        'Traditional Catalan liqueur guarded by the Dragon and Four Bars. Crafted in Vandellòs (El Baix Camp) since 1910 and exported temperature-controlled worldwide.',
      locationLine: 'Vandellòs · El Baix Camp · Catalonia',
      navTitle: 'Navigation',
      hubsTitle: 'Estates & Hubs',
      legalTitle: 'Fictitious Legal',
      legalLinks: {
        avis: 'Legal Notice',
        privacitat: 'Privacy Policy (GDPR)',
        cookies: 'Cookie Policy',
        incoterms: 'Incoterms 2020 Terms',
      },
      copyright: 'All rights reserved · Student project.',
      bottomOrigin: 'Product of Catalonia · Est. 1910',
    },
    legal: {
      reminder: 'Reminder: fictitious sample documentation for academic evaluation only.',
      closeBtn: 'Understood, close',
      docs: {
        avis: {
          title: 'Legal Notice (Fictitious Student Document)',
          tag: 'General Information',
          body: [
            'This website is an educational prototype developed strictly in a student context for frontend engineering and foreign trade coursework.',
            'All references to Ratafina de Can Mariana S.L., tax ID B-17984421, tariffs, and export routes are simulated.',
          ],
        },
        privacitat: {
          title: 'Privacy Policy (Simulated)',
          tag: 'GDPR (EU 2016/679)',
          body: [
            'No personal data submitted in this demonstration environment is stored on production servers or shared with third parties.',
            'All forms process locally in your browser for interactive demonstration.',
          ],
        },
        cookies: {
          title: 'Cookie Policy (Fictitious)',
          tag: 'ePrivacy Directive',
          body: [
            'This prototype uses strictly essential client-side state for language preference and order selection.',
            'No advertising or tracking cookies are active.',
          ],
        },
        incoterms: {
          title: 'Foreign Trade Terms (Incoterms 2020)',
          tag: 'Export Framework',
          body: [
            'International shipping simulations follow ICC Incoterms 2020 (FOB, CIF, DAP, DDP) and EU EMCS excise regulations.',
          ],
        },
      },
    },
  },

  fr: {
    nav: {
      inici: 'Accueil',
      serveis: 'Collection & Services',
      quisom: 'Maison',
      blog: 'Chroniques',
      tracking: 'Suivi',
      contacte: 'Contact',
      quoteCta: 'Demander un Devis',
      cartLabel: 'Commande',
      brandSubline: 'LIQUEUR CATALANE',
      mobileTagline: 'Can Mariana (Vandellòs) · Export : +34 977 82 44 22',
    },
    hero: {
      originKicker: 'Masia Can Mariana · Vandellòs, El Baix Camp · Depuis 1910',
      heritageLine: 'Haute Liqueur Catalane & Logistique Internationale',
      headlinePrefix: 'L’âme traditionnelle de la Catalogne dans le monde :',
      headlineAccent: 'Ratafina de Can Mariana',
      headlineSuffix: 'et commerce extérieur de précision.',
      subtitle:
        'Depuis 1910, nous élaborons à Vandellòs une ratafia d’exception à partir de noix vertes cueillies la nuit de la Saint-Jean et macérées 40 jours au soleil et à la rosée. Sous l’égide du Dragon et des Quatre Barres, nous allions savoir-faire gastronomique, fret frigorifique à 15°C et ingénierie douanière.',
      primaryCta: 'Demander un Devis',
      secondaryCta: 'Voir les Services',
      trust1: 'Conformité accises EMCS et traçabilité par lot',
      trust2: 'Conteneurs reefer télémétrés à 14°C – 16°C',
      showcaseTitle: 'Collection du Chai · Éditions Officielles',
      tabDrac: 'Gran Reserva Dragon Noir',
      tabTradicio: 'Tradition Classique',
      viewArt: 'Admirer l’Étiquette',
      dracTitle: 'Gran Reserva Dragon Noir · 31% vol.',
      dracSub: '36 mois en fûts de chêne centenaires · Depuis 1910',
      tradicioTitle: 'Tradition Classique · 28% vol.',
      tradicioSub: '40 jours Sol i Serena · Sceau de cire catalan',
      footerNote: 'Sous le signe du Dragon de Catalogne et de la Senyera',
      metrics: {
        val1: 'Depuis 1910',
        label1: 'Masia Can Mariana',
        desc1: 'Quatre générations à Vandellòs (El Baix Camp).',
        val2: '40 Jours',
        label2: 'Sol i Serena',
        desc2: 'Macération naturelle en plein air aux noix vertes.',
        val3: '14°C – 16°C',
        label3: 'Chaîne du Froid Reefer',
        desc3: 'Stabilité thermique garantie jusqu’à destination.',
        val4: '+28 Pays',
        label4: 'Exportation Gourmet',
        desc4: 'Port de Tarragone & ZAL 2 Port de Barcelone.',
      },
    },
    catalog: {
      kicker: 'Éditions Gastronomiques & Allocation B2B',
      title: 'La Collection Ratafia de Can Mariana',
      subtitle:
        'Trois cuvées d’exception issues de notre domaine de Vandellòs. Habillées d’or gaufré, de parchemin historique et de coffrets en chêne pour les tables étoilées et importateurs exigeants.',
      b2bNote: 'Tarifs B2B restauration et export · À l’unité ou par caisse de 6 bouteilles.',
      requestPriceList: 'Demander le tarif export',
      agingLabel: 'Élevage',
      botanicalsLabel: 'Botaniques',
      herbsUnit: 'herbes et noix',
      b2bPriceLabel: 'Tarif B2B',
      retailLabel: 'Prix conseillé',
      tastingSheetBtn: 'Fiche de Dégustation',
      addToCartBtn: 'Ajouter',
      addedFeedback: 'Ajouté',
      viewArtBtn: 'Agrandir',
      tastingModalHeading: 'Notes de Dégustation du Maître Distillateur',
      botanicalsHeading: 'Botaniques Récoltés dans le Baix Camp et la Serra de Llaberia',
      pairingHeading: 'Accords Recommandés',
      originLabel: 'Origine',
      abvLabel: 'Degré',
      closeBtn: 'Fermer',
      requestSampleBtn: 'Demander un Échantillon',
      items: [
        {
          id: 'ratafina-can-mariana-gran-reserva-drac',
          name: 'Ratafina de Can Mariana · Gran Reserva Dragon Noir',
          edition: 'Édition Traditionnelle Noir & Or · Depuis 1910',
          alcoholPercent: 31,
          aging: '36 mois en fûts de chêne centenaire',
          volume: '70 cl',
          priceB2B: '26,50 € / btl.',
          unitPriceNum: 26.5,
          priceRetail: '52,00 €',
          description:
            'La cuvée la plus noble de notre maison. Ornée du Dragon traditionnel, de la Croix de Saint-Georges et des quatre barres dorées, élevée 3 ans en chêne centenaire. Arômes profonds de noix grillée du Baix Camp, cacao, figues sèches et bois précieux.',
          herbsCount: 48,
          tastingNotes: [
            'Robe ambre sombre aux reflets d’or ancien',
            'Chêne toasté, caroube, café torréfié et cannelle',
            'Finale longue et fraîche sur le romarin sauvage',
          ],
          pairing: [
            'Chocolat noir 85% à la fleur de sel',
            'Fromages persillés affinés de montagne',
          ],
          botanicals: [
            'Noix vertes de la Saint-Jean à Vandellòs',
            'Millepertuis',
            'Verveine citronnelle',
            'Badiane étoilée',
            'Sauge et sarriette',
            'Cannelle de Ceylan',
          ],
          origin: 'Masia Can Mariana, Vandellòs (El Baix Camp, Catalogne)',
          image: GRAN_RESERVA_DRAC_IMAGE,
          labelArt: ETIQUETA_HERALDICA_DRAC,
        },
        {
          id: 'ratafina-can-mariana-tradicio-vintage',
          name: 'Ratafina de Can Mariana · Tradition Classique',
          edition: 'Parchemin Illustré & Sceau de Cire · Recette 1910',
          alcoholPercent: 28,
          aging: '18 mois Sol i Serena et foudre de bois',
          volume: '70 cl',
          priceB2B: '16,20 € / btl.',
          unitPriceNum: 16.2,
          priceRetail: '32,50 €',
          description:
            'L’âme authentique des fins de repas catalans. Présentée en étui parchemin orné du heaume de chevalier, du dragon d’or, de la Croix de Saint-Georges et du sceau de cire rouge.',
          herbsCount: 42,
          tastingNotes: [
            'Bouquet vif de noix fraîche et d’herbes aromatiques',
            'Touches florales de sureau, mélisse et thym citron',
            'Bouche veloutée, chaleureuse et harmonieuse',
          ],
          pairing: [
            'Biscuits croquants aux amandes et noisettes',
            'Crème catalane caramélisée',
          ],
          botanicals: [
            'Noix vertes de la Saint-Jean',
            'Thym citron de la Serra de Llaberia',
            'Fleur de sureau de Vandellòs',
            'Menthe pouliot et poivrée',
            'Coriandre et écorce d’orange amère',
          ],
          origin: 'Serra de Llaberia & Vandellòs (El Baix Camp)',
          image: TRADICIO_CLASSICA_IMAGE,
          labelArt: ETIQUETA_VINTAGE,
        },
        {
          id: 'ratafina-can-mariana-seleccio-drac-b2b',
          name: 'Ratafina de Can Mariana · Édition Coffret Bois',
          edition: 'Coffret Chêne Pyrogravé · Allocation Export',
          alcoholPercent: 30,
          aging: 'Lot numéroté avec certification thermique export',
          volume: 'Flacon + Coffret Bois (70 cl)',
          priceB2B: '34,00 € / coffret',
          unitPriceNum: 34.0,
          priceRetail: '68,00 €',
          description:
            'Présentation prestige en coffret de bois sombre gravé au fer chaud du R au Dragon de Can Mariana. Idéal pour cadeaux d’affaires, épiceries fines et grandes tables.',
          herbsCount: 48,
          tastingNotes: [
            'Corps structuré couleur acajou lumineux',
            'Équilibre entre épices douces et noix verte mûre',
            'Conditionnement thermique maritime homologué',
          ],
          pairing: [
            'Haute pâtisserie et chocolats grands crus',
            'Dégustations privées et réceptions',
          ],
          botanicals: [
            'Infusion complète des 48 botaniques du Baix Camp',
            'Noix des montagnes de Vandellòs',
          ],
          origin: 'Masia Can Mariana & Port de Barcelone ZAL 2',
          image: CAIXA_FUSTA_IMAGE,
          labelArt: CAIXA_FUSTA_IMAGE,
        },
      ],
    },
    services: {
      kicker: 'Opérations Logistiques & Commerce Extérieur',
      title: 'Nos Trois Produits Logistiques d’Exportation',
      subtitle:
        'Ingénierie logistique et commerce international : nous allions l’élaboration de Vandellòs à la palettisation EUR-EPAL, au fret reefer sous régime suspensif EMCS et aux entrepôts sous douane.',
      servicePrefix: 'PROD. LOGISTIQUE',
      techRefLabel: 'Réf. Interne',
      customsLabel: 'Code TARIC / Norme',
      highlightsLabel: 'Spécifications Techniques d’Exploitation',
      detailsBtn: 'Fiche Technique',
      quoteBtn: 'Devis',
      modalSpecsTitle: 'Paramètres Techniques de Commerce International',
      modalReqsTitle: 'Protocoles normatifs, douaniers et d’arrimage inclus',
      requestOpBtn: 'Demander l’Opération',
      items: [
        {
          id: 'ratafia-reserva-export',
          number: '01',
          technicalRef: 'CM-LOG-01 · EXP-PACK',
          customsCode: 'TARIC 2208.70.10 · GS1-128',
          title: 'Conditionnement Export, Palettisation EUR & Conformité Réglementaire',
          shortDesc:
            'Préparation sous nomenclature TARIC 2208.70.10, palettisation EUR-EPAL (1200×800 mm), emballage ISTA-3A et étiquetage UE, FDA/TTB et Japon.',
          fullDesc:
            'Produit logistique au départ de notre usine de Vandellòs. Chaque flacon (macération 40 jours et élevage jusqu’à 36 mois en fût) est conditionné en cartons renforcés de 6 bouteilles avec croisillons ISTA-3A, filmage thermique avec cornières et traçabilité logistique SSCC / GS1-128.',
          image: SERVICE_1_IMAGE,
          badge: 'Unité de Charge & Conformité',
          features: [
            'Palettisation normée EUR-EPAL (1200×800×1420 mm) : 4 couches × 15 cartons (60 cartons / 360 bt · ~680 kg bruts)',
            'Classement douanier TARIC 2208.70.10 (liqueurs 28%–31% vol. en contenants ≤ 2L)',
            'Étiquetage réglementaire multi-marchés : Règl. UE 1169/2011, TTB/COLA (USA) et JFIR (Japon)',
            'Certificat d’Origine non préférentielle, bulletin d’analyse œnologique et codes-barres SSCC',
          ],
          specs: [
            { label: 'Unité de charge', value: 'EUR-EPAL 1200×800 mm (680 kg)' },
            { label: 'Code TARIC', value: '2208.70.10 (28%–31% vol.)' },
            { label: 'Emballage', value: 'ISTA-3A · Cornières + GS1-128' },
            { label: 'Conformité', value: 'UE 1169/2011 · TTB · JFIR' },
          ],
        },
        {
          id: 'logistica-cadena-fred',
          number: '02',
          technicalRef: 'CM-LOG-02 · RFR-EMCS',
          customsCode: 'ISO 1AAA Reefer · EMCS / e-DA',
          title: 'Fret Maritime Reefer (15°C) & Ingénierie Douanière Accises',
          shortDesc:
            'Conteneurs maritimes 20’ / 40’ High Cube Reefer (14°C–16°C) avec sonde EN 12830, régime suspensif EMCS (e-DA / ARC), DAU 1000 et B/L.',
          fullDesc:
            'Solution de transport frigorifique international et de gestion des droits d’accises. Expédition exclusive en Reefer ISO régulés à 14,0°C–16,0°C (±0,3°C · 65% HR) sous assurance tous risques Institute Cargo Clauses (A) depuis Tarragone et Barcelone ZAL 2.',
          image: SERVICE_2_IMAGE,
          badge: 'FCL / LCL Reefer & Douanes',
          features: [
            'Conteneurs ISO 1AAA 20’RF (11 palettes EUR) et 40’HCRF (23 palettes EUR) à 14°C–16°C / 65% HR avec télémétrie EN 12830',
            'Circulation d’alcools en suspension de droits sous n° d’accises CAE via EMCS / e-DA (code ARC)',
            'Dédouanement export DAU (Régime 1000), connaissement Clean On Board (B/L) et EUR-1 / attestation REX',
            'Assurance transport Institute Cargo Clauses (A) compatible Incoterms® 2020 (EXW, FCA, FOB, CIF, DDP)',
          ],
          specs: [
            { label: 'Contrôle thermique', value: '14°C–16°C (±0,3°C · 65% HR)' },
            { label: 'Capacité FCL', value: '11 EUR (20’RF) / 23 EUR (40’HC)' },
            { label: 'Régime douanier', value: 'CAE · EMCS (ARC) · DAU 1000' },
            { label: 'Hubs & Assurance', value: 'BCN ZAL2 / TGN · ICC (A)' },
          ],
        },
        {
          id: 'distribucio-horeca-b2b',
          number: '03',
          technicalRef: 'CM-LOG-03 · DDA-B2B',
          customsCode: 'Incoterms® DDP/DAP · Entrepôt DDA',
          title: 'Cross-Docking en Entrepôt Fiscal (DDA) & Distribution B2B',
          shortDesc:
            'Stocks tampons sous douane en Europe et outre-mer pour groupage réfrigéré LTL (48–72h UE) et livraison dédouanée clé en main DDP.',
          fullDesc:
            'Architecture de distribution capillaire B2B vers les importateurs et tables étoilées de +28 pays. Le cross-docking en entrepôt fiscal (Paris-Rungis, Milan, Rotterdam, Londres, Yokohama, Newark) suspend les accises jusqu’à la mise à la consommation.',
          image: SERVICE_3_IMAGE,
          badge: 'Entrepôt Fiscal & LTL 15°C',
          features: [
            'Réseau d’entrepôts sous douane et fiscaux (DDA) avec préparation LTL frigorifique à 15°C',
            'Délais UE de 48–72h par route et liaisons maritimes régulières de 28–34 jours (Barcelone – Yokohama)',
            'Liquidation des droits de douane, accises et TVA en DDP ou livraison DAP/CIF pour importateurs agréés',
            'Échanges EDI, Packing List multidevises (EUR/USD/JPY) et coffrets d’échantillons pour sommeliers',
          ],
          specs: [
            { label: 'Délai (Lead Time)', value: '48–72h UE / 28–34j Asie' },
            { label: 'Régime de stock', value: 'Entrepôt Fiscal DDA · Cross-Dock' },
            { label: 'Livraison B2B', value: 'LTL Frigo 15°C (1 carton–FCL)' },
            { label: 'Incoterms / Devises', value: 'DDP / DAP · EUR, USD, JPY' },
          ],
        },
      ],
    },
    about: {
      kicker: 'Terroir & Histoire · Depuis 1910',
      titleLine1: 'Ancrés à Vandellòs, El Baix Camp.',
      titleAccent: 'Servis sur les tables les plus nobles du monde.',
      p1: 'Fondée en 1910 à la Masia Can Mariana, entre les montagnes côtières de Vandellòs et la Serra de Llaberia, notre maison perpétue une recette centenaire fidèle à la terre catalane.',
      p2: 'Chaque nuit de la Saint-Jean, nous récoltons à la main les noix vertes tendres et jusqu’à 48 plantes sauvages — verveine, thym citron, sauge, sarriette et sureau — pour une macération de 40 jours et 40 nuits au soleil et à la rosée.',
      p3: 'Le Dragon traditionnel couronnant notre R et les quatre barres de la Senyera incarnent cette promesse : porter l’authenticité de la Catalogne des ports de Tarragone et Barcelone jusqu’aux caves du monde entier.',
      imageAlt: 'Montagnes de Vandellòs, Serra de Llaberia et paysage du Baix Camp',
      crestSubtitle: 'Emblème Traditionnel de la Maison',
      crestDesc: 'Gardien ancestral de nos forêts méditerranéennes et de la recette de 1910 depuis quatre générations.',
      pillars: [
        { title: 'Récolte de Saint-Jean', desc: 'Noix vertes et herbes sauvages de la Serra de Llaberia.' },
        { title: '40 Jours Sol i Serena', desc: 'Macération naturelle sous la brise marine du Baix Camp.' },
        { title: 'Tarragone vers le Monde', desc: 'Logistique réfrigérée certifiée vers +28 marchés.' },
      ],
    },
    blog: {
      kicker: 'Chroniques de Can Mariana',
      title: 'Cahiers de Terroir, Tradition & Commerce Extérieur',
      subtitle:
        'Récits sur la botanique du Baix Camp, la symbolique de notre Dragon et les exigences techniques du transport frigorifique des spiritueux.',
      readArticle: 'Lire la chronique',
      authorPrefix: 'Par',
      editorialNoteTitle: 'Note du Service Export',
      editorialNoteBody:
        'Besoin de certificats d’analyse, de documents douaniers ou d’échantillons ? Contactez notre domaine de Vandellòs ou notre bureau de Barcelone.',
      closeBtn: 'Fermer l’article',
      posts: [
        {
          id: 'simbologia-drac-can-mariana',
          title: 'Le Dragon de Can Mariana : Tradition et garde de la terre',
          date: '12 Novembre 2026',
          readTime: '4 min',
          category: 'Tradition & Histoire',
          excerpt:
            'Pourquoi un dragon ailé enlace-t-il le R de Ratafina ? Le lien entre Saint-Georges, les crêtes de Vandellòs et notre recette de 1910.',
          content: [
            'Dans la tradition catalane, le dragon est le gardien noble des trésors naturels. Notre R entrelacé rend hommage aux montagnes de Vandellòs et à quatre générations familiales.',
            'Sur nos étiquettes Parchemin et Dragon Noir, il scelle notre refus de tout compromis industriel.',
          ],
          author: 'Eudald Mariana i Puig · 4e Génération',
        },
        {
          id: 'nit-sant-joan-herbes-remeieres',
          title: 'La Saint-Jean à Vandellòs : Noix vertes et 48 botaniques',
          date: '24 Juin 2026',
          readTime: '5 min',
          category: 'Culture & Terroir',
          excerpt:
            'Au solstice d’été dans la Serra de Llaberia, les bonbonnes de verre entament 40 jours sous le soleil et la rosée marine.',
          content: [
            'Les noix vertes doivent être cueillies tant qu’une aiguille peut les traverser, le 24 juin à l’aube, avant de rejoindre thym, verveine, sauge et sureau.',
            'L’amplitude entre soleil estival et brise nocturne révèle toute la finesse aromatique.',
          ],
          author: 'Jordi Colomer i Mas · Maître Distillateur',
        },
        {
          id: 'cadena-fred-exportacio-licors',
          title: 'Transporter l’arôme intact : Chaîne du froid à 15°C',
          date: '18 Août 2026',
          readTime: '6 min',
          category: 'Logistique & Export',
          excerpt:
            'Pourquoi la ratafia artisanale exige des conteneurs reefer climatisés de Tarragone et Barcelone jusqu’à Tokyo ou New York.',
          content: [
            'Une ratafia artisanale est une macération vivante riche en polyphénols. En conteneur sec, la chaleur tropicale dépasse 50°C et altère les huiles essentielles.',
            'Nos liaisons reefer à 14°C–16°C garantissent une fraîcheur identique à celle du chai de Vandellòs.',
          ],
          author: 'Clara Puigdevall · Opérations Internationales',
        },
      ],
    },
    contact: {
      kicker: 'Service Direct B2B & Export',
      title: 'Contact & Demandes Opérationnelles',
      subtitle:
        'Joignez directement notre distillerie de Vandellòs (El Baix Camp) ou notre délégation portuaire à Barcelone ZAL 2. Réponse sous 24 heures ouvrées.',
      office1Title: 'Siège & Distillerie Historique (Depuis 1910)',
      office1Sub: 'Masia Can Mariana · Vandellòs',
      office2Title: 'Bureau Portuaire & Entrepôt Fiscal',
      office2Sub: 'ZAL 2 · Port de Barcelone',
      hoursTitle: 'Horaires & Expéditions',
      hoursLine1: 'Lundi au Vendredi : 08h00 – 18h30 CET',
      hoursLine2: 'Dédouanement et fret frigorifique : Actif 24/7',
      formTitle: 'Formulaire de Demande Opérationnelle',
      formSub: 'Renseignez vos coordonnées professionnelles pour recevoir un devis logistique ou tarifaire.',
      opTypeLabel: 'Objet de l’opération',
      opTypes: [
        { value: 'cotitzacio-logistica', label: 'Devis Fret Réfrigéré (Port de Tarragone / Barcelone)' },
        { value: 'exportacio-ratafia', label: 'Importation de Ratafina de Can Mariana' },
        { value: 'comanda-horeca', label: 'Approvisionnement B2B Horeca & Gastronomie' },
        { value: 'mostres-sommeliers', label: 'Coffret d’Échantillons pour Sommeliers' },
        { value: 'assessorament-duaner', label: 'Conseil Douanier & Accises (EMCS, DAU, FDA)' },
      ],
      nameLabel: 'Nom et Prénom',
      namePlaceholder: 'Ex : Montserrat Puig i Bosch',
      companyLabel: 'Entreprise / Établissement',
      companyPlaceholder: 'Ex : Maison Gourmet Paris SARL',
      emailLabel: 'Courriel Professionnel',
      emailPlaceholder: 'nom@entreprise.com',
      messageLabel: 'Demande Opérationnelle',
      messagePlaceholder:
        'Précisez le port ou la ville de destination, le volume estimé (bouteilles ou palettes), les contraintes thermiques ou questions douanières...',
      prefillPrefix: 'Demande concernant',
      submitBtn: 'Envoyer la Demande Opérationnelle',
      submittingBtn: 'Enregistrement en cours...',
      gdprNote: 'Traitement confidentiel conforme au RGPD européen.',
      errName: 'Veuillez saisir votre nom complet.',
      errCompany: 'Veuillez indiquer le nom de votre entreprise.',
      errEmailReq: 'Le courriel professionnel est requis.',
      errEmailFmt: 'Veuillez saisir une adresse e-mail valide.',
      errMsg: 'Veuillez détailler votre demande (10 caractères minimum).',
      successTag: 'Référence Dossier',
      successTitle: 'Demande enregistrée',
      successBody1: 'Merci,',
      successBody2: 'Notre équipe export étudiera votre dossier et vous répondra sous 24 heures à l’adresse',
      successDateLabel: 'Date de réception',
      successOpLabel: 'Type d’opération',
      resetBtn: 'Envoyer une autre demande',
    },
    quote: {
      title: 'Calculateur Logistique International',
      subtitle: 'Estimation immédiate de fret réfrigéré et douane depuis la Catalogne',
      preselected: 'Produit ou service sélectionné :',
      originLabel: 'Hub de Départ',
      origins: [
        'Masia Can Mariana (Vandellòs, El Baix Camp)',
        'Port de Tarragone / Aéroport de Reus (Costa Daurada)',
        'Port de Barcelone (Terminal ZAL 2)',
      ],
      destLabel: 'Destination Internationale',
      dests: [
        'France · Paris / Lyon (UE)',
        'Italie · Milan / Rome (UE)',
        'Royaume-Uni · Port de Felixstowe (Londres)',
        'États-Unis · Port de New York / Newark',
        'Japon · Port de Tokyo (NRT/HND)',
        'Singapour · Jurong Port Terminal',
      ],
      volumeLabel: 'Volume de Chargement (Palettes Europe)',
      palletsUnit: 'palettes',
      bottlesUnit: 'bouteilles de 70 cl',
      scale1: '1 Palette (540 btl.)',
      scale2: '10 Palettes (Groupage)',
      scale3: '20 Palettes (Conteneur FCL)',
      incotermLabel: 'Incoterm 2020',
      incoterms: [
        { value: 'CIF', label: 'CIF (Coût, Assurance et Fret jusqu’au port)' },
        { value: 'DAP', label: 'DAP (Rendu au lieu de destination)' },
        { value: 'DDP', label: 'DDP (Rendu Droits Acquittés)' },
        { value: 'FOB', label: 'FOB (Franco à Bord Barcelone/Tarragone)' },
      ],
      reeferTitle: 'Chaîne du Froid 14°C – 16°C',
      reeferSub: 'Conteneur Reefer télémétré obligatoire',
      reeferIncluded: 'Toujours inclus',
      transitLabel: 'Transit estimé :',
      transitEU: '48 – 72 heures routier',
      transitSea: '18 – 24 jours maritime',
      costLabel: 'Coût logistique indicatif :',
      costNote: 'Hors droits d’accises locaux à destination',
      perBottle: '/ bouteille',
      cancelBtn: 'Annuler',
      submitBtn: 'Demander un Devis Officiel',
      generatingBtn: 'Création du dossier...',
    },
    cart: {
      title: 'Votre Commande B2B / Gourmet',
      subtitle: 'Allocation directe depuis le chai de Masia Can Mariana',
      emptyTitle: 'Votre commande est vide',
      emptyDesc: 'Ajoutez nos éditions officielles pour réserver votre lot ou estimer le transport.',
      exploreBtn: 'Voir la Collection',
      subtotalLabel: 'Sous-total estimé (Départ Vandellòs)',
      shippingNote: 'Les frais de transport réfrigéré seront calculés selon la destination.',
      removeBtn: 'Retirer',
      checkoutBtn: 'Confirmer & Chiffrer le Transport',
      clearBtn: 'Vider la commande',
      orderConfirmedTitle: 'Réservation transférée au formulaire !',
      orderConfirmedDesc: 'Complétez vos coordonnées ci-dessous pour finaliser.',
    },
    footer: {
      studentTitle: 'Mention Académique — Projet Étudiant',
      studentBody:
        'Ce site est un prototype de test réalisé exclusivement dans un cadre étudiant à des fins pédagogiques. Toutes les marques, opérations, contrats et tarifs présentés sont fictifs.',
      brandDesc:
        'Liqueur traditionnelle catalane veillée par le Dragon et la Senyera. Élaborée à Vandellòs (El Baix Camp) depuis 1910 et exportée sous température dirigée.',
      locationLine: 'Vandellòs · El Baix Camp · Catalogne',
      navTitle: 'Navigation',
      hubsTitle: 'Sites & Hubs',
      legalTitle: 'Mentions Fictives',
      legalLinks: {
        avis: 'Mentions Légales',
        privacitat: 'Confidentialité (RGPD)',
        cookies: 'Politique de Cookies',
        incoterms: 'Conditions Incoterms 2020',
      },
      copyright: 'Tous droits réservés · Projet étudiant.',
      bottomOrigin: 'Produit de Catalogne · Depuis 1910',
    },
    legal: {
      reminder: 'Rappel : documentation fictive à vocation exclusivement pédagogique.',
      closeBtn: 'Compris, fermer',
      docs: {
        avis: {
          title: 'Mentions Légales (Document Fictif Étudiant)',
          tag: 'Informations Générales',
          body: [
            'Ce site web est un prototype académique réalisé à des fins d’apprentissage en développement frontend et commerce international.',
            'Les entités, tarifs et contrats mentionnés sont purement fictifs.',
          ],
        },
        privacitat: {
          title: 'Politique de Confidentialité (Simulée)',
          tag: 'RGPD (UE 2016/679)',
          body: [
            'Aucune donnée saisie sur ce prototype n’est conservée sur un serveur ni transmise à des tiers.',
          ],
        },
        cookies: {
          title: 'Politique de Cookies (Fictice)',
          tag: 'Directive ePrivacy',
          body: [
            'Seul l’état technique local de session (langue et panier) est utilisé dans votre navigateur.',
          ],
        },
        incoterms: {
          title: 'Conditions Export (Incoterms 2020)',
          tag: 'Commerce Extérieur',
          body: [
            'Les simulations reposent sur les règles ICC Incoterms 2020 (FOB, CIF, DAP, DDP) et le régime européen EMCS.',
          ],
        },
      },
    },
  },

  it: {
    nav: {
      inici: 'Inizio',
      serveis: 'Collezione & Servizi',
      quisom: 'La Masia',
      blog: 'Diario',
      tracking: 'Tracciamento',
      contacte: 'Contatti',
      quoteCta: 'Richiedi Preventivo',
      cartLabel: 'Ordine',
      brandSubline: 'LIQUORE CATALANO',
      mobileTagline: 'Can Mariana (Vandellòs) · Export: +34 977 82 44 22',
    },
    hero: {
      originKicker: 'Masia Can Mariana · Vandellòs, El Baix Camp · Dal 1910',
      heritageLine: 'Alta Liquoreria Catalana & Logistica Internazionale',
      headlinePrefix: 'L’anima tradizionale della Catalogna nel mondo:',
      headlineAccent: 'Ratafina de Can Mariana',
      headlineSuffix: 'e commercio estero di precisione.',
      subtitle:
        'Dal 1910 produciamo a Vandellòs la più nobile ratafia catalana con noci verdi raccolte la notte di San Giovanni e macerate 40 giorni al sole e alla rugiada. Sotto l’emblema del Drago e delle Quattro Barre, uniamo alta gastronomia, trasporto refrigerato a 15°C e gestione doganale globale.',
      primaryCta: 'Richiedi Preventivo',
      secondaryCta: 'Vedi Servizi',
      trust1: 'Certificazione accise EMCS e tracciabilità di lotto',
      trust2: 'Container reefer telemetrati a 14°C – 16°C',
      showcaseTitle: 'Collezione di Cantina · Edizioni Ufficiali',
      tabDrac: 'Gran Reserva Drago Nero',
      tabTradicio: 'Tradizione Classica',
      viewArt: 'Esamina l’Etichetta',
      dracTitle: 'Gran Reserva Drago Nero · 31% vol.',
      dracSub: '36 mesi in botti centenarie di rovere · Dal 1910',
      tradicioTitle: 'Tradizione Classica · 28% vol.',
      tradicioSub: '40 giorni Sol i Serena · Sigillo di ceralacca catalano',
      footerNote: 'Custodito dal Drago di Catalogna e dalla Senyera',
      metrics: {
        val1: 'Dal 1910',
        label1: 'Masia Can Mariana',
        desc1: 'Quattro generazioni a Vandellòs (El Baix Camp).',
        val2: '40 Giorni',
        label2: 'Sol i Serena',
        desc2: 'Macerazione naturale al sole con noci di San Giovanni.',
        val3: '14°C – 16°C',
        label3: 'Catena del Freddo Reefer',
        desc3: 'Protezione termica costante fino a destinazione.',
        val4: '+28 Paesi',
        label4: 'Export Gourmet',
        desc4: 'Porto di Tarragona e ZAL 2 Porto di Barcellona.',
      },
    },
    catalog: {
      kicker: 'Edizioni Gourmet & Allocazione B2B',
      title: 'La Collezione di Ratafia Can Mariana',
      subtitle:
        'Tre espressioni magistrali dalla nostra tenuta di Vandellòs. Bottiglie impreziosite da oro a rilievo, pergamena storica e cofanetti in legno pregiato per l’alta ristorazione internazionale.',
      b2bNote: 'Listino B2B per ristorazione ed export · Disponibile per singola confezione o casse da 6 bottiglie.',
      requestPriceList: 'Richiedi listino export',
      agingLabel: 'Affinamento',
      botanicalsLabel: 'Botaniche',
      herbsUnit: 'erbe e noci',
      b2bPriceLabel: 'Tariffa B2B',
      retailLabel: 'Prezzo consigliato',
      tastingSheetBtn: 'Scheda Degustazione',
      addToCartBtn: 'Aggiungi',
      addedFeedback: 'Aggiunto',
      viewArtBtn: 'Ingrandisci',
      tastingModalHeading: 'Note di Degustazione del Mastro Distillatore',
      botanicalsHeading: 'Botaniche Raccolte nel Baix Camp e Serra de Llaberia',
      pairingHeading: 'Abbinamenti Consigliati',
      originLabel: 'Origine',
      abvLabel: 'Gradazione',
      closeBtn: 'Chiudi',
      requestSampleBtn: 'Richiedi Campione B2B',
      items: [
        {
          id: 'ratafina-can-mariana-gran-reserva-drac',
          name: 'Ratafina de Can Mariana · Gran Reserva Drago Nero',
          edition: 'Edizione Tradizionale Nero & Oro · Dal 1910',
          alcoholPercent: 31,
          aging: '36 mesi in botti centenarie di rovere',
          volume: '70 cl',
          priceB2B: '26,50 € / bt.',
          unitPriceNum: 26.5,
          priceRetail: '52,00 €',
          description:
            'La riserva più prestigiosa della nostra cantina. Ornata dal Drago tradizionale, dalla Croce di San Giorgio e dalle quattro barre d’oro, riposa 3 anni in rovere centenario. Note profonde di noce tostata del Baix Camp, cacao, fichi secchi e legno nobile.',
          herbsCount: 48,
          tastingNotes: [
            'Ambra scuro intenso con riflessi oro antico',
            'Rovere tostato, carruba, caffè e cannella di Ceylon',
            'Finale lungo e balsamico di rosmarino selvatico',
          ],
          pairing: [
            'Cioccolato fondente 85% con fiocchi di sale',
            'Formaggi erborinati d’alpeggio',
          ],
          botanicals: [
            'Noci verdi di San Giovanni a Vandellòs',
            'Iperico',
            'Erba cedrina',
            'Anice stellato',
            'Salvia e santoreggia',
            'Cannella di Ceylon',
          ],
          origin: 'Masia Can Mariana, Vandellòs (El Baix Camp, Catalogna)',
          image: GRAN_RESERVA_DRAC_IMAGE,
          labelArt: ETIQUETA_HERALDICA_DRAC,
        },
        {
          id: 'ratafina-can-mariana-tradicio-vintage',
          name: 'Ratafina de Can Mariana · Tradizione Classica',
          edition: 'Pergamena Illustrata & Ceralacca · Ricetta 1910',
          alcoholPercent: 28,
          aging: '18 mesi Sol i Serena e tino di legno',
          volume: '70 cl',
          priceB2B: '16,20 € / bt.',
          unitPriceNum: 16.2,
          priceRetail: '32,50 €',
          description:
            'L’essenza autentica della tradizione catalana. Presentata in astuccio pergamena con elmo cavalleresco, drago dorato, Croce di San Giorgio e sigillo rosso in ceralacca.',
          herbsCount: 42,
          tastingNotes: [
            'Bouquet vivace di noce verde ed erbe fresche',
            'Note floreali di sambuco, melissa e timo limone',
            'Sorso vellutato, avvolgente e armonico',
          ],
          pairing: [
            'Biscotti croccanti alle mandorle e nocciole',
            'Crema catalana caramellata',
          ],
          botanicals: [
            'Noci verdi di San Giovanni',
            'Timo limone della Serra de Llaberia',
            'Fiore di sambuco di Vandellòs',
            'Mentuccia e menta piperita',
            'Coriandolo e scorza d’arancia amara',
          ],
          origin: 'Serra de Llaberia e Vandellòs (El Baix Camp)',
          image: TRADICIO_CLASSICA_IMAGE,
          labelArt: ETIQUETA_VINTAGE,
        },
        {
          id: 'ratafina-can-mariana-seleccio-drac-b2b',
          name: 'Ratafina de Can Mariana · Edizione Cassetta in Legno',
          edition: 'Cofanetto in Rovere Pirografato · Export Selezionato',
          alcoholPercent: 30,
          aging: 'Lotto numerato con certificazione termica export',
          volume: 'Bottiglia + Cofanetto Legno (70 cl)',
          priceB2B: '34,00 € / conf.',
          unitPriceNum: 34.0,
          priceRetail: '68,00 €',
          description:
            'Presentazione di rappresentanza in cofanetto di legno scuro marchiato a fuoco con la R del Drago di Can Mariana. Ideale per regali aziendali, enoteche e grandi carte dei distillati.',
          herbsCount: 48,
          tastingNotes: [
            'Corpo strutturato color mogano brillante',
            'Equilibrio tra spezie calde e noce verde matura',
            'Imballaggio termico omologato per rotte oceaniche',
          ],
          pairing: [
            'Alta pasticceria e pralineria d’autore',
            'Degustazioni private ed eventi istituzionali',
          ],
          botanicals: [
            'Infusione completa di 48 botaniche del Baix Camp',
            'Noci delle montagne di Vandellòs',
          ],
          origin: 'Masia Can Mariana & Porto di Barcellona ZAL 2',
          image: CAIXA_FUSTA_IMAGE,
          labelArt: CAIXA_FUSTA_IMAGE,
        },
      ],
    },
    services: {
      kicker: 'Logistica Operativa & Commercio Estero',
      title: 'I Tre Prodotti Logistici d’Esportazione',
      subtitle:
        'Ingegneria logistica e commercio estero di precisione: integriamo la produzione di Vandellòs con pallettizzazione EUR-EPAL, trasporto reefer EMCS in sospensione d’accisa e depositi fiscali.',
      servicePrefix: 'PROD. LOGISTICO',
      techRefLabel: 'Rif. Interno',
      customsLabel: 'Codice TARIC / Norma',
      highlightsLabel: 'Specifiche Tecniche Operative',
      detailsBtn: 'Scheda Tecnica',
      quoteBtn: 'Preventivo',
      modalSpecsTitle: 'Parametri Tecnici di Commercio Internazionale',
      modalReqsTitle: 'Protocolli normativi, doganali e di stivaggio inclusi',
      requestOpBtn: 'Richiedi Operazione',
      items: [
        {
          id: 'ratafia-reserva-export',
          number: '01',
          technicalRef: 'CM-LOG-01 · EXP-PACK',
          customsCode: 'TARIC 2208.70.10 · GS1-128',
          title: 'Confezionamento Export, Pallettizzazione EUR & Omologazione',
          shortDesc:
            'Preparazione lotti sotto voce TARIC 2208.70.10, pallettizzazione EUR-EPAL (1200×800 mm), imballaggio ISTA-3A ed etichette UE, FDA/TTB e Giappone.',
          fullDesc:
            'Prodotto logistico all’origine dallo stabilimento di Vandellòs. Ogni bottiglia (macerazione Sol i Serena di 40 giorni e affinamento fino a 36 mesi in rovere) viene imballata in cartoni rinforzati da 6 unità con alveari antiurto ISTA-3A, film termoretraibile con paraspigoli e tracciabilità SSCC / GS1-128.',
          image: SERVICE_1_IMAGE,
          badge: 'Unità di Carico & Compliance',
          features: [
            'Pallettizzazione certificata EUR-EPAL (1200×800×1420 mm): 4 strati × 15 cartoni (60 cartoni / 360 bt · ~680 kg lordi)',
            'Classificazione doganale TARIC 2208.70.10 (liquori 28%–31% vol. in recipienti ≤ 2L)',
            'Etichettatura conforme multi-mercato: Reg. UE 1169/2011, TTB/COLA (USA) e JFIR (Giappone)',
            'Emissione di Certificato d’Origine non preferenziale, analisi enologica e codifica SSCC',
          ],
          specs: [
            { label: 'Unità di carico', value: 'EUR-EPAL 1200×800 mm (680 kg)' },
            { label: 'Voce TARIC', value: '2208.70.10 (28%–31% vol.)' },
            { label: 'Imballaggio', value: 'ISTA-3A · Paraspigoli + GS1-128' },
            { label: 'Conformità', value: 'UE 1169/2011 · TTB · JFIR' },
          ],
        },
        {
          id: 'logistica-cadena-fred',
          number: '02',
          technicalRef: 'CM-LOG-02 · RFR-EMCS',
          customsCode: 'ISO 1AAA Reefer · EMCS / e-AD',
          title: 'Trasporto Marittimo Reefer (15°C) & Dogana Accise EMCS',
          shortDesc:
            'Container oceanici 20’ / 40’ High Cube Reefer (14°C–16°C) con sonda EN 12830, regime sospensivo EMCS (e-AD / ARC), DAU 1000 e Clean B/L.',
          fullDesc:
            'Soluzione integrata di trasporto refrigerato internazionale e ingegneria doganale per prodotti soggetti ad accisa. Operiamo esclusivamente con unità Reefer ISO calibrate a 14,0°C–16,0°C (±0,3°C · 65% UR) con copertura assicurativa Institute Cargo Clauses (A) da Tarragona e Barcellona ZAL 2.',
          image: SERVICE_2_IMAGE,
          badge: 'FCL / LCL Reefer & Dogana',
          features: [
            'Container ISO 1AAA 20’RF (11 pallet EUR) e 40’HCRF (23 pallet EUR) a 14°C–16°C / 65% UR con logger EN 12830',
            'Circolazione alcolici in sospensione d’accisa con codice CAE tramite sistema EMCS / e-AD (codice ARC)',
            'Sdoganamento export DAU (Regime 1000), polizza di carico Clean On Board B/L ed EUR-1 / REX',
            'Assicurazione all-risk Institute Cargo Clauses (A) per Incoterms® 2020 (EXW, FCA, FOB, CIF, DDP)',
          ],
          specs: [
            { label: 'Controllo termico', value: '14°C–16°C (±0,3°C · 65% UR)' },
            { label: 'Capacità FCL', value: '11 EUR (20’RF) / 23 EUR (40’HC)' },
            { label: 'Regime fiscale', value: 'CAE · EMCS (ARC) · DAU 1000' },
            { label: 'Hub & Polizza', value: 'BCN ZAL2 / TGN · ICC (A)' },
          ],
        },
        {
          id: 'distribucio-horeca-b2b',
          number: '03',
          technicalRef: 'CM-LOG-03 · DDA-B2B',
          customsCode: 'Incoterms® DDP/DAP · Deposito DDA',
          title: 'Cross-Docking in Deposito Fiscale (DDA) & Distribuzione B2B',
          shortDesc:
            'Scorte strategiche in depositi doganali europei e hub extra-UE per groupage frigo LTL (48–72h UE) e consegna chiavi in mano DDP.',
          fullDesc:
            'Architettura distributiva B2B dedicata a importatori e alta ristorazione in oltre 28 paesi. Il cross-docking presso depositi fiscali (Parigi-Rungis, Milano, Rotterdam, Londra, Yokohama, Newark) posticipa l’imposizione delle accise fino all’immissione in consumo.',
          image: SERVICE_3_IMAGE,
          badge: 'Deposito Fiscale & LTL 15°C',
          features: [
            'Rete di Depositi Fiscali e Doganali (DDA) con consolidamento e picking LTL refrigerato a 15°C',
            'Transito terrestre UE in 48–72 ore e linee marittime regolari da 28–34 giorni (Barcellona – Yokohama)',
            'Sdoganamento e assolvimento accise/IVA in modalità DDP oppure consegna diretta DAP/CIF',
            'Flussi EDI, Packing List multivaluta (EUR/USD/JPY) e kit tecnici di degustazione per sommelier',
          ],
          specs: [
            { label: 'Lead Time (UE/Mar)', value: '48–72h UE / 28–34g Asia' },
            { label: 'Regime stock', value: 'Deposito Fiscale DDA · Cross-Dock' },
            { label: 'Consegna B2B', value: 'LTL Frigo 15°C (1 colli–FCL)' },
            { label: 'Incoterms / Valute', value: 'DDP / DAP · EUR, USD, JPY' },
          ],
        },
      ],
    },
    about: {
      kicker: 'Territorio & Storia · Dal 1910',
      titleLine1: 'Radicati a Vandellòs, El Baix Camp.',
      titleAccent: 'Serviti sulle tavole più nobili del mondo.',
      p1: 'Fondata nel 1910 nella storica Masia Can Mariana, tra le montagne mediterranee di Vandellòs e la Serra de Llaberia, la nostra casa custodisce una ricetta centenaria fedele alla Catalogna.',
      p2: 'Ogni notte di San Giovanni raccogliamo a mano le noci verdi tenere e fino a 48 erbe aromatiche — cedrina, timo limone, salvia, santoreggia e sambuco — per una macerazione di 40 giorni al sole e alla brezza notturna prima dell’affinamento in rovere.',
      p3: 'Il Drago tradizionale sulla nostra R e le quattro barre della Senyera testimoniano la nostra promessa: portare il carattere autentico catalano da Tarragona e Barcellona fino alle cantine più esigenti del mondo.',
      imageAlt: 'Montagne di Vandellòs, Serra de Llaberia e paesaggio del Baix Camp',
      crestSubtitle: 'Emblema Tradizionale della Casa',
      crestDesc: 'Custode ancestrale dei nostri boschi mediterranei e della ricetta del 1910 da quattro generazioni.',
      pillars: [
        { title: 'Raccolto di San Giovanni', desc: 'Noci verdi ed erbe spontanee della Serra de Llaberia.' },
        { title: '40 Giorni Sol i Serena', desc: 'Macerazione naturale sotto la brezza del Baix Camp.' },
        { title: 'Da Tarragona al Mondo', desc: 'Logistica refrigerata certificata verso +28 mercati.' },
      ],
    },
    blog: {
      kicker: 'Cronache di Can Mariana',
      title: 'Quaderni di Territorio, Tradizione & Export',
      subtitle:
        'Racconti sulla cultura botanica del Baix Camp, la simbologia del Drago e gli standard tecnici della logistica refrigerata per distillati d’autore.',
      readArticle: 'Leggi articolo',
      authorPrefix: 'A cura di',
      editorialNoteTitle: 'Nota dell’Ufficio Export',
      editorialNoteBody:
        'Serve documentazione doganale, certificati d’origine o campionature per sommelier? Contattate la nostra sede di Vandellòs o Barcellona.',
      closeBtn: 'Chiudi lettura',
      posts: [
        {
          id: 'simbologia-drac-can-mariana',
          title: 'Il Drago di Can Mariana: Tradizione e custodia della terra',
          date: '12 Novembre 2026',
          readTime: '4 min',
          category: 'Tradizione & Storia',
          excerpt:
            'Perché un drago alato avvolge la R di Ratafina: il legame tra San Giorgio, le vette di Vandellòs e la ricetta del 1910.',
          content: [
            'Nella tradizione catalana, il drago è il nobile custode dei tesori della natura. La nostra R intrecciata rende omaggio alle montagne di Vandellòs e a quattro generazioni familiari.',
            'Sulle etichette Pergamena e Drago Nero suggella la nostra fedeltà all’artigianalità pura.',
          ],
          author: 'Eudald Mariana i Puig · 4ª Generazione',
        },
        {
          id: 'nit-sant-joan-herbes-remeieres',
          title: 'La Notte di San Giovanni a Vandellòs: Noci verdi e 48 botaniche',
          date: '24 Giugno 2026',
          readTime: '5 min',
          category: 'Cultura & Territorio',
          excerpt:
            'Al solstizio d’estate nella Serra de Llaberia, le damigiane di vetro iniziano 40 giorni tra sole mediterraneo e brezza marina.',
          content: [
            'Le noci verdi vanno raccolte quando possono ancora essere trapassate da un ago, il 24 giugno all’alba, unendosi a timo, cedrina, salvia e sambuco.',
            'L’alternanza tra sole estivo e aria notturna estrae gli oli essenziali senza artifici.',
          ],
          author: 'Jordi Colomer i Mas · Mastro Distillatore',
        },
        {
          id: 'cadena-fred-exportacio-licors',
          title: 'Spedire l’aroma intatto: Catena del freddo a 15°C nel mondo',
          date: '18 Agosto 2026',
          readTime: '6 min',
          category: 'Logistica & Export',
          excerpt:
            'Perché la ratafia artigianale richiede container reefer climatizzati da Tarragona e Barcellona fino a Tokyo e New York.',
          content: [
            'Una ratafia artigianale è un’infusione viva ricca di polifenoli. Nei container standard il calore oceanico supera i 50°C alterando le note floreali.',
            'Le nostre rotte reefer a 14°C–16°C preservano la freschezza originale della cantina di Vandellòs.',
          ],
          author: 'Clara Puigdevall · Operazioni Internazionali',
        },
      ],
    },
    contact: {
      kicker: 'Assistenza Diretta B2B & Export',
      title: 'Contatti e Richieste Operative',
      subtitle:
        'Contattate la nostra distilleria a Vandellòs (El Baix Camp) o la delegazione portuale Barcellona ZAL 2. Risposta garantita entro 24 ore lavorative.',
      office1Title: 'Sede Centrale & Distilleria Storica (Dal 1910)',
      office1Sub: 'Masia Can Mariana · Vandellòs',
      office2Title: 'Ufficio Portuale & Deposito Fiscale',
      office2Sub: 'ZAL 2 · Porto di Barcellona',
      hoursTitle: 'Orari e Spedizioni',
      hoursLine1: 'Lunedì – Venerdì: 08:00 – 18:30 CET',
      hoursLine2: 'Sdoganamento e carico refrigerato: Attivo 24/7',
      formTitle: 'Modulo di Richiesta Operativa',
      formSub: 'Inserite i vostri dati aziendali per ricevere un preventivo logistico o commerciale.',
      opTypeLabel: 'Ambito dell’operazione',
      opTypes: [
        { value: 'cotitzacio-logistica', label: 'Preventivo Nolo Refrigerato (Porto di Tarragona / Barcellona)' },
        { value: 'exportacio-ratafia', label: 'Importazione Bottiglie Ratafina de Can Mariana' },
        { value: 'comanda-horeca', label: 'Fornitura B2B per Alta Ristorazione & Horeca' },
        { value: 'mostres-sommeliers', label: 'Kit Campioni Tecnici per Sommelier' },
        { value: 'assessorament-duaner', label: 'Consulenza Doganale & Accise (EMCS, DAU, FDA)' },
      ],
      nameLabel: 'Nome e Cognome',
      namePlaceholder: 'Es: Montserrat Puig i Bosch',
      companyLabel: 'Azienda / Ristorante',
      companyPlaceholder: 'Es: Enoteca Gourmet Milano S.r.l.',
      emailLabel: 'Email Aziendale',
      emailPlaceholder: 'nome@azienda.it',
      messageLabel: 'Richiesta Operativa',
      messagePlaceholder:
        'Indicate porto o città di destinazione, quantità stimata di bottiglie o pallet, requisiti termici o note doganali...',
      prefillPrefix: 'Richiesta relativa a',
      submitBtn: 'Invia Richiesta Operativa',
      submittingBtn: 'Registrazione in corso...',
      gdprNote: 'Trattamento riservato dei dati commerciali conforme al GDPR UE.',
      errName: 'Inserite il vostro nome completo.',
      errCompany: 'Indicate il nome dell’azienda.',
      errEmailReq: 'L’email aziendale è obbligatoria.',
      errEmailFmt: 'Inserite un indirizzo email valido.',
      errMsg: 'Descrivete la richiesta operativa (minimo 10 caratteri).',
      successTag: 'Riferimento Pratica',
      successTitle: 'Richiesta operativa ricevuta',
      successBody1: 'Grazie,',
      successBody2: 'Il nostro ufficio export esaminerà la pratica e risponderà entro 24 ore all’indirizzo',
      successDateLabel: 'Data di ricezione',
      successOpLabel: 'Tipo di operazione',
      resetBtn: 'Invia un’altra richiesta',
    },
    quote: {
      title: 'Calcolatore Logistico Internazionale',
      subtitle: 'Stima immediata di nolo refrigerato e dogana dalla Catalogna',
      preselected: 'Prodotto o servizio selezionato:',
      originLabel: 'Hub di Partenza',
      origins: [
        'Masia Can Mariana (Vandellòs, El Baix Camp)',
        'Porto di Tarragona / Aeroporto di Reus (Costa Daurada)',
        'Porto di Barcellona (Terminal ZAL 2)',
      ],
      destLabel: 'Destinazione Internazionale',
      dests: [
        'Italia · Milano / Roma (UE)',
        'Francia · Parigi / Lione (UE)',
        'Regno Unito · Porto di Felixstowe (Londra)',
        'USA · Porto di New York / Newark',
        'Giappone · Porto di Tokyo (NRT/HND)',
        'Singapore · Jurong Port Terminal',
      ],
      volumeLabel: 'Volume di Carico (Euro Pallet)',
      palletsUnit: 'pallet',
      bottlesUnit: 'bottiglie da 70 cl',
      scale1: '1 Pallet (540 bt.)',
      scale2: '10 Pallet (Groupage)',
      scale3: '20 Pallet (Container FCL)',
      incotermLabel: 'Incoterm 2020',
      incoterms: [
        { value: 'CIF', label: 'CIF (Costo, Assicurazione e Nolo fino al porto)' },
        { value: 'DAP', label: 'DAP (Reso al magazzino di destinazione)' },
        { value: 'DDP', label: 'DDP (Reso Sdoganato)' },
        { value: 'FOB', label: 'FOB (Franco a Bordo Barcellona/Tarragona)' },
      ],
      reeferTitle: 'Catena del Freddo 14°C – 16°C',
      reeferSub: 'Container Reefer telemetrato obbligatorio',
      reeferIncluded: 'Sempre incluso',
      transitLabel: 'Transito stimato:',
      transitEU: '48 – 72 ore via terra',
      transitSea: '18 – 24 giorni via mare',
      costLabel: 'Costo logistico indicativo:',
      costNote: 'Escluse accise locali a destinazione',
      perBottle: '/ bottiglia',
      cancelBtn: 'Annulla',
      submitBtn: 'Richiedi Preventivo Ufficiale',
      generatingBtn: 'Preparazione pratica...',
    },
    cart: {
      title: 'Il Vostro Ordine B2B / Gourmet',
      subtitle: 'Allocazione diretta dalla cantina Masia Can Mariana',
      emptyTitle: 'L’ordine è vuoto',
      emptyDesc: 'Aggiungete le nostre edizioni ufficiali per prenotare o richiedere la spedizione.',
      exploreBtn: 'Vedi Collezione',
      subtotalLabel: 'Subtotale stimato (Franco Vandellòs)',
      shippingNote: 'Il trasporto refrigerato sarà quotato in base alla destinazione.',
      removeBtn: 'Rimuovi',
      checkoutBtn: 'Conferma Riserva & Preventivo Spedizione',
      clearBtn: 'Svuota ordine',
      orderConfirmedTitle: 'Riserva trasferita al modulo!',
      orderConfirmedDesc: 'Completate i vostri dati di contatto qui sotto.',
    },
    footer: {
      studentTitle: 'Avviso Accademico — Progetto Studentesco',
      studentBody:
        'Questo è un sito di prova realizzato esclusivamente in ambito studentesco a scopo didattico. Tutti i marchi, le operazioni logistiche, i contratti e i prezzi sono fittizi.',
      brandDesc:
        'Liquore tradizionale catalano custodito dal Drago e dalla Senyera. Prodotto a Vandellòs (El Baix Camp) dal 1910 ed esportato a temperatura controllata.',
      locationLine: 'Vandellòs · El Baix Camp · Catalogna',
      navTitle: 'Navigazione',
      hubsTitle: 'Sedi e Hub',
      legalTitle: 'Note Legali Fittizie',
      legalLinks: {
        avis: 'Avviso Legale',
        privacitat: 'Privacy (GDPR)',
        cookies: 'Cookie Policy',
        incoterms: 'Condizioni Incoterms 2020',
      },
      copyright: 'Tutti i diritti riservati · Progetto studentesco.',
      bottomOrigin: 'Prodotto della Catalogna · Dal 1910',
    },
    legal: {
      reminder: 'Promemoria: documentazione fittizia esclusivamente per uso didattico.',
      closeBtn: 'Ho capito, chiudi',
      docs: {
        avis: {
          title: 'Avviso Legale (Documento Fittizio Studentesco)',
          tag: 'Informazioni Generali',
          body: [
            'Questo sito web è un prototipo educativo sviluppato in ambito studentesco per esercitazioni di frontend e commercio internazionale.',
            'Tutti i riferimenti a Ratafina de Can Mariana S.L., codice fiscale B-17984421 e tariffe sono simulati.',
          ],
        },
        privacitat: {
          title: 'Informativa sulla Privacy (Simulata)',
          tag: 'GDPR (UE 2016/679)',
          body: [
            'Nessun dato inserito in questo ambiente dimostrativo viene salvato su server reali o ceduto a terzi.',
          ],
        },
        cookies: {
          title: 'Cookie Policy (Fittizia)',
          tag: 'Direttiva ePrivacy',
          body: [
            'Viene utilizzato esclusivamente lo stato locale del browser per la lingua e la selezione dell’ordine.',
          ],
        },
        incoterms: {
          title: 'Condizioni Export (Incoterms 2020)',
          tag: 'Commercio Estero',
          body: [
            'Le simulazioni seguono le regole ICC Incoterms 2020 (FOB, CIF, DAP, DDP) e il sistema europeo EMCS.',
          ],
        },
      },
    },
  },

  es: {
    nav: {
      inici: 'Inicio',
      serveis: 'Servicios / Catálogo',
      quisom: 'Quiénes Somos',
      blog: 'Blog',
      tracking: 'Seguimiento',
      contacte: 'Contacto',
      quoteCta: 'Solicitar Cotización',
      cartLabel: 'Pedido',
      brandSubline: 'LICOR CATALÁN',
      mobileTagline: 'Can Mariana (Vandellòs) · Exportación: +34 977 82 44 22',
    },
    hero: {
      originKicker: 'Masía Can Mariana · Vandellòs, El Baix Camp · Desde 1910',
      heritageLine: 'Alta Licorería Catalana & Logística Internacional',
      headlinePrefix: 'El alma tradicional de Cataluña en el mundo:',
      headlineAccent: 'Ratafina de Can Mariana',
      headlineSuffix: 'y comercio exterior de precisión.',
      subtitle:
        'Desde 1910 elaboramos en Vandellòs la ratafía más noble de nuestra tierra con nueces verdes recolectadas la noche de San Juan y 40 días a sol y serena. Bajo la custodia del Dragón y la Senyera, unimos artesanía gourmet con transporte refrigerado a 15°C y gestión aduanera global.',
      primaryCta: 'Solicitar Cotización',
      secondaryCta: 'Ver Servicios',
      trust1: 'Certificado de impuestos especiales EMCS y trazabilidad de lote',
      trust2: 'Contenedores reefer sensorizados a 14°C – 16°C',
      showcaseTitle: 'Colección de Bodega · Ediciones Oficiales',
      tabDrac: 'Gran Reserva Dragón Negro',
      tabTradicio: 'Tradición Clásica',
      viewArt: 'Ver Etiqueta Tradicional',
      dracTitle: 'Gran Reserva Dragón Negro · 31% vol.',
      dracSub: '36 meses en barricas centenarias de roble · Edición 1910',
      tradicioTitle: 'Tradición Clásica · 28% vol.',
      tradicioSub: '40 días a sol y serena · Sello de lacre catalán',
      footerNote: 'Presidido por el Dragón de Cataluña y las Cuatro Barras',
      metrics: {
        val1: 'Desde 1910',
        label1: 'Masía Can Mariana',
        desc1: 'Cuatro generaciones en Vandellòs (El Baix Camp).',
        val2: '40 Días',
        label2: 'A Sol y Serena',
        desc2: 'Maceración solar natural con nueces de San Juan.',
        val3: '14°C – 16°C',
        label3: 'Cadena de Frío Reefer',
        desc3: 'Protección térmica integral hasta destino final.',
        val4: '+28 Países',
        label4: 'Exportación Gourmet',
        desc4: 'Puerto de Tarragona y ZAL 2 Puerto de Barcelona.',
      },
    },
    catalog: {
      kicker: 'Ediciones Gourmet & Compra Directa B2B',
      title: 'La Colección de Ratafía de Can Mariana',
      subtitle:
        'Tres expresiones magistrales de nuestra bodega en Vandellòs. Botellas vestidas con oro repujado, pergamino tradicional y estuches de madera noble para mesas distinguidas e importadores internacionales.',
      b2bNote: 'Tarifas B2B para restauración y exportación · Pedido unitario o en cajas de 6 botellas.',
      requestPriceList: 'Solicitar tarifa de exportación',
      agingLabel: 'Crianza',
      botanicalsLabel: 'Botánicos',
      herbsUnit: 'hierbas y nueces',
      b2bPriceLabel: 'Tarifa B2B',
      retailLabel: 'PVP recomendado',
      tastingSheetBtn: 'Ficha de Cata',
      addToCartBtn: 'Añadir a Pedido',
      addedFeedback: 'Añadido',
      viewArtBtn: 'Ampliar',
      tastingModalHeading: 'Notas de Cata del Maestro Destilador',
      botanicalsHeading: 'Botánicos Recolectados en el Baix Camp y Serra de Llaberia',
      pairingHeading: 'Maridajes Recomendados',
      originLabel: 'Origen',
      abvLabel: 'Graduación',
      closeBtn: 'Cerrar',
      requestSampleBtn: 'Solicitar Muestra B2B',
      items: [
        {
          id: 'ratafina-can-mariana-gran-reserva-drac',
          name: 'Ratafina de Can Mariana · Gran Reserva Dragón Negro',
          edition: 'Lujo Tradicional en Negro y Oro · Desde 1910',
          alcoholPercent: 31,
          aging: '36 meses en barricas de roble centenario',
          volume: '70 cl',
          priceB2B: '26,50 € / bot.',
          unitPriceNum: 26.5,
          priceRetail: '52,00 €',
          description:
            'La joya más noble de nuestra bodega. Presidida por el Dragón tradicional, la Cruz de San Jorge y las cuatro barras doradas, reposa 3 años en barricas centenarias de roble. Notas profundas de nuez tostada del Baix Camp, cacao, higos secos y madera noble.',
          herbsCount: 48,
          tastingNotes: [
            'Ámbar oscuro profundo con reflejos de oro viejo',
            'Roble tostado, algarroba, café en grano y canela',
            'Final largo con frescor balsámico de romero silvestre',
          ],
          pairing: [
            'Chocolate negro 85% de Agramunt con escamas de sal',
            'Quesos azules artesanos de montaña',
          ],
          botanicals: [
            'Nueces verdes de San Juan en Vandellòs',
            'Hierba de San Juan',
            'Hierba luisa',
            'Anís estrellado',
            'Salvia y ajedrea',
            'Canela de Ceilán',
          ],
          origin: 'Masía Can Mariana, Vandellòs (El Baix Camp)',
          image: GRAN_RESERVA_DRAC_IMAGE,
          labelArt: ETIQUETA_HERALDICA_DRAC,
        },
        {
          id: 'ratafina-can-mariana-tradicio-vintage',
          name: 'Ratafina de Can Mariana · Tradición Clásica',
          edition: 'Pergamino Ilustrado & Sello de Lacre · Receta 1910',
          alcoholPercent: 28,
          aging: '18 meses a sol y serena y tina de madera',
          volume: '70 cl',
          priceB2B: '16,20 € / bot.',
          unitPriceNum: 16.2,
          priceRetail: '32,50 €',
          description:
            'La esencia auténtica de las sobremesas catalanas. Presentada en estuche color pergamino, yelmo de caballero coronado por el dragón dorado, la Cruz de San Jorge y sello de lacre rojo con las cuatro barras.',
          herbsCount: 42,
          tastingNotes: [
            'Aroma vibrante a nuez tierna y hierbas frescas',
            'Toques florales de saúco, melisa y tomillo limonero',
            'Entrada aterciopelada, cálida y equilibrada',
          ],
          pairing: [
            'Carquinyolis de almendra y avellana del Baix Camp',
            'Crema catalana caramelizada',
          ],
          botanicals: [
            'Nueces verdes de San Juan',
            'Tomillo limonero de la Serra de Llaberia',
            'Flor de saúco de Vandellòs',
            'Poleo y menta piperita',
            'Cilantro y piel de naranja amarga',
          ],
          origin: 'Serra de Llaberia y Vandellòs (El Baix Camp)',
          image: TRADICIO_CLASSICA_IMAGE,
          labelArt: ETIQUETA_VINTAGE,
        },
        {
          id: 'ratafina-can-mariana-seleccio-drac-b2b',
          name: 'Ratafina de Can Mariana · Caja Madera Edición Especial',
          edition: 'Estuche de Roble Pirograbado · Exportación Selecta',
          alcoholPercent: 30,
          aging: 'Lote numerado con certificación térmica de exportación',
          volume: 'Botella + Caja Madera (70 cl)',
          priceB2B: '34,00 € / estuche',
          unitPriceNum: 34.0,
          priceRetail: '68,00 €',
          description:
            'Presentación institucional y de colección con caja de madera oscura grabada a fuego con la R del Dragón de Can Mariana. Diseñada para regalos corporativos de alta dirección, tiendas delicatessen y cartas de sumilleres.',
          herbsCount: 48,
          tastingNotes: [
            'Cuerpo estructurado y brillante de ámbar caoba',
            'Equilibrio entre especias cálidas y nuez verde madura',
            'Embalaje térmico homologado para rutas oceánicas',
          ],
          pairing: [
            'Postres de alta gastronomía y chocolatería fina',
            'Degustaciones privadas y recepciones oficiales',
          ],
          botanicals: [
            'Colección de los 48 botánicos del Baix Camp',
            'Nueces de las montañas de Vandellòs',
          ],
          origin: 'Masía Can Mariana & ZAL 2 Puerto de Barcelona',
          image: CAIXA_FUSTA_IMAGE,
          labelArt: CAIXA_FUSTA_IMAGE,
        },
      ],
    },
    services: {
      kicker: 'Operativa Logística & Comercio Exterior',
      title: 'Los Tres Productos Logísticos de Exportación',
      subtitle:
        'Ingeniería logística y comercio exterior de precisión: unimos la elaboración artesanal de Vandellòs con estandarización paletizada EUR-EPAL, cadena de frío reefer bajo régimen suspensivo EMCS y distribución fiscal global.',
      servicePrefix: 'PROD. LOGÍSTICO',
      techRefLabel: 'Ref. Interna',
      customsLabel: 'Código TARIC / Norma',
      highlightsLabel: 'Especificaciones Técnicas de Operativa',
      detailsBtn: 'Ficha Técnica',
      quoteBtn: 'Cotizar',
      modalSpecsTitle: 'Parámetros Técnicos de Comercio Internacional',
      modalReqsTitle: 'Protocolos normativos, documentales y de estiba incluidos',
      requestOpBtn: 'Solicitar Operación',
      items: [
        {
          id: 'ratafia-reserva-export',
          number: '01',
          technicalRef: 'CM-LOG-01 · EXP-PACK',
          customsCode: 'TARIC 2208.70.10 · GS1-128',
          title: 'Acondicionamiento Exportación, Paletización EUR & Homologación',
          shortDesc:
            'Preparación de lotes bajo partida TARIC 2208.70.10, paletización EUR-EPAL (1200×800 mm), embalaje ISTA-3A y etiquetado legal UE, FDA/TTB y Japón.',
          fullDesc:
            'Producto logístico de origen en la planta de envasado de Vandellòs. Cada botella (macerada 40 días a sol y serena y envejecida hasta 36 meses en roble) se expide en cajas reforzadas de 6 unidades con separadores celulares antiimpacto ISTA-3A, retractilado térmico con cantoneras y codificación logística-aduanera SSCC / GS1-128.',
          image: SERVICE_1_IMAGE,
          badge: 'Unidad de Carga & Compliance',
          features: [
            'Paletización certificada EUR-EPAL (1200×800×1420 mm): 4 capas × 15 cajas (60 cajas / 360 botellas · ~680 kg brutos)',
            'Clasificación arancelaria TARIC 2208.70.10 (licores con grado 28%–31% vol. en envases ≤ 2L)',
            'Homologación de etiquetado multilingüe: Reg. UE 1169/2011, COLA/FDA (EE. UU.) y Ley Sanitaria JFIR (Japón)',
            'Emisión de Certificado de Origen no preferencial, boletín de análisis enológico y trazabilidad SSCC',
          ],
          specs: [
            { label: 'Unidad de carga', value: 'EUR-EPAL 1200×800 mm (680 kg)' },
            { label: 'Partida TARIC', value: '2208.70.10 (28%–31% vol.)' },
            { label: 'Embalaje', value: 'ISTA-3A · Cantonera + GS1-128' },
            { label: 'Homologación', value: 'UE 1169/2011 · TTB · JFIR' },
          ],
        },
        {
          id: 'logistica-cadena-fred',
          number: '02',
          technicalRef: 'CM-LOG-02 · RFR-EMCS',
          customsCode: 'ISO 1AAA Reefer · EMCS / e-DA',
          title: 'Transporte Marítimo Reefer (15°C) & Ingeniería Aduanera II.EE.',
          shortDesc:
            'Flete oceánico en contenedores 20’ / 40’ High Cube Reefer (14°C–16°C) con IoT EN 12830, circulación en régimen suspensivo EMCS (e-DA), DUA 1000 y B/L.',
          fullDesc:
            'Solución integral de transporte internacional con control térmico y gestión de Impuestos Especiales (II.EE.). Operamos exclusivamente en unidades Reefer calibradas a 14,0°C–16,0°C (±0,3°C · 65% HR) bajo póliza Institute Cargo Clauses (A), despachando desde Puerto de Tarragona y ZAL 2 Puerto de Barcelona.',
          image: SERVICE_2_IMAGE,
          badge: 'FCL / LCL Reefer & Aduanas',
          features: [
            'Contenedores ISO 1AAA 20’RF (11 palés EUR) y 40’HCRF (23 palés EUR) a 14°C–16°C y 65% HR con datalogger EN 12830',
            'Circulación de alcohol en régimen suspensivo bajo CAE mediante EMCS / e-DA con generación de código ARC',
            'Despacho DUA de Exportación (Código 1000), emisión de Clean On Board Bill of Lading (B/L) y EUR-1 / REX',
            'Cobertura aseguradora integral Institute Cargo Clauses (A) bajo Incoterms® 2020 (EXW, FCA, FOB, CIF, DDP)',
          ],
          specs: [
            { label: 'Estabilidad térmica', value: '14°C–16°C (±0,3°C · 65% HR)' },
            { label: 'Capacidad FCL', value: '11 EUR (20’RF) / 23 EUR (40’HC)' },
            { label: 'Régimen fiscal/aduanero', value: 'CAE · EMCS (ARC) · DUA 1000' },
            { label: 'Hubs & Seguro', value: 'BCN ZAL2 / TGN · ICC (A)' },
          ],
        },
        {
          id: 'distribucio-horeca-b2b',
          number: '03',
          technicalRef: 'CM-LOG-03 · DDA-B2B',
          customsCode: 'Incoterms® DDP/DAP · Depósito DDA',
          title: 'Cross-Docking en Depósito Fiscal (DDA) & Distribución Horeca B2B',
          shortDesc:
            'Stock estratégico en depósitos aduaneros europeos y hubs extracomunitarios para grupaje refrigerado LTL (48–72h UE) y entrega llave en mano DDP.',
          fullDesc:
            'Arquitectura de distribución capilar B2B orientada a importadores y restauración Michelin en +28 países. El cross-docking en depósitos fiscales (París-Rungis, Milán, Róterdam, Londres, Yokohama y Newark) permite diferir el devengo de impuestos especiales hasta su puesta a consumo final.',
          image: SERVICE_3_IMAGE,
          badge: 'Depósitos Fiscales & LTL 15°C',
          features: [
            'Red de Depósitos Fiscales y Aduaneros (DDA) con consolidación y picking capilar LTL frigorífico a 15°C',
            'Tránsito terrestre UE en 48–72h y rutas oceánicas regulares de 28–34 días (Puerto de Barcelona – Yokohama/Tokio)',
            'Liquidación de aranceles, impuestos especiales nacionales e IVA en DDP o entrega directa DAP/CIF para importadores',
            'Intercambio documental EDI / Packing List valorado multidivisa (EUR/USD/JPY) y kits técnicos de cata',
          ],
          specs: [
            { label: 'Lead Time (UE / Mar)', value: '48–72h UE / 28–34d Asia' },
            { label: 'Modalidad stock', value: 'Depósito Fiscal DDA · Cross-Dock' },
            { label: 'Entrega B2B', value: 'LTL Frigo 15°C (1 caja–FCL)' },
            { label: 'Incoterms & Divisas', value: 'DDP / DAP · EUR, USD, JPY' },
          ],
        },
      ],
    },
    about: {
      kicker: 'El Territorio & Nuestra Historia · Desde 1910',
      titleLine1: 'Raíces en Vandellòs, El Baix Camp.',
      titleAccent: 'Proyección en las mesas más nobles del mundo.',
      p1: 'Fundada en 1910 en la masía familiar de Can Mariana, entre las montañas mediterráneas de Vandellòs y la Serra de Llaberia, nuestra casa custodia una receta centenaria que honra la tierra catalana en cada botella.',
      p2: 'La noche mágica de San Juan recolectamos a mano las nueces verdes tiernas y hasta 48 plantas aromáticas de nuestro entorno —hierba luisa, tomillo limonero, salvia, ajedrea y flor de saúco— para dejarlas reposar 40 días y 40 noches a sol y serena antes de madurar en roble centenario.',
      p3: 'El Dragón tradicional que corona nuestra R y las cuatro barras de la Senyera simbolizan esta fuerza intacta: llevamos el carácter genuino de Cataluña desde el Puerto de Tarragona y Barcelona hasta las bodegas más exigentes del planeta.',
      imageAlt: 'Montañas de Vandellòs, Serra de Llaberia y paisaje del Baix Camp',
      crestSubtitle: 'Emblema Tradicional de la Casa',
      crestDesc: 'Custodia ancestral del bosque mediterráneo y la receta de 1910 a través de cuatro generaciones.',
      pillars: [
        { title: 'Cosecha de San Juan', desc: 'Nueces verdes y hierbas silvestres de la Serra de Llaberia.' },
        { title: '40 Días a Sol y Serena', desc: 'Maceración solar bajo el cielo claro y la brisa del Baix Camp.' },
        { title: 'Puente Tarragona – Mundo', desc: 'Logística refrigerada certificada hacia +28 mercados.' },
      ],
    },
    blog: {
      kicker: 'Crónicas de Can Mariana',
      title: 'Cuaderno de Territorio, Tradición y Comercio Exterior',
      subtitle:
        'Reflexiones sobre la cultura botánica del Baix Camp, la simbología del Dragón y los estándares técnicos de la logística internacional de destilados de autor.',
      readArticle: 'Leer crónica',
      authorPrefix: 'Firmado por',
      editorialNoteTitle: 'Nota del Departamento de Exportación',
      editorialNoteBody:
        '¿Necesita documentación técnica, fichas aduaneras o muestras para una carta de vinos y licores? Contacte con nuestra oficina de Vandellòs o Barcelona.',
      closeBtn: 'Cerrar lectura',
      posts: [
        {
          id: 'simbologia-drac-can-mariana',
          title: 'El Dragón de Can Mariana: Tradición y custodia de la tierra',
          date: '12 Noviembre 2026',
          readTime: '4 min',
          category: 'Tradición & Historia',
          excerpt:
            '¿Por qué un dragón alado entrelaza la R de Ratafina? El vínculo entre la leyenda de San Jorge, las sierras de Vandellòs y la receta de 1910.',
          content: [
            'En la tradición catalana, el dragón es el guardián noble de los tesoros de la naturaleza. En Can Mariana, la letra R se entrelaza con el dragón como tributo a las sierras escarpadas de Vandellòs y al tesón de nuestra familia.',
            'Tanto en la etiqueta Vintage de pergamino como en el Gran Reserva Dragón Negro, el dragón y la Senyera reafirman el compromiso de mantener intacta la elaboración artesanal de 1910.',
          ],
          author: 'Eudald Mariana i Puig · 4.ª Generación',
        },
        {
          id: 'nit-sant-joan-herbes-remeieres',
          title: 'La Noche de San Juan en Vandellòs: Nueces verdes y 48 botánicos',
          date: '24 Junio 2026',
          readTime: '5 min',
          category: 'Cultura & Territorio',
          excerpt:
            'Cuando el solsticio de verano despierta la Serra de Llaberia y las garrafas de vidrio inician los 40 días a sol y serena.',
          content: [
            'Las nueces verdes deben recolectarse cuando aún pueden atravesarse con una aguja, coincidiendo con el solsticio de San Juan. A primera hora de la mañana, se unen al romero, el tomillo, la hierba luisa y la flor de saúco.',
            'La alternancia entre el sol intenso de julio y la brisa nocturna del Baix Camp extrae toda la riqueza aromática sin procesos químicos.',
          ],
          author: 'Jordi Colomer i Mas · Maestro Destilador',
        },
        {
          id: 'cadena-fred-exportacio-licors',
          title: 'Transportar el aroma intacto: Cadena de frío a 15°C hacia el mundo',
          date: '18 Agosto 2026',
          readTime: '6 min',
          category: 'Logística & Exportación',
          excerpt:
            'Por qué la ratafía de autor requiere contenedores reefer climatizados desde el Puerto de Tarragona y Barcelona hasta Tokio o Nueva York.',
          content: [
            'Una ratafía artesanal es una maceración viva rica en polifenoles y aceites esenciales. En contenedores convencionales, el calor oceánico puede degradar su finura floral.',
            'Por ello operamos exclusivamente con contenedores reefer a 14°C–16°C sensorizados, preservando la frescura original de la bodega de Vandellòs en cada copa servida en el extranjero.',
          ],
          author: 'Clara Puigdevall · Operaciones Internacionales',
        },
      ],
    },
    contact: {
      kicker: 'Atención Directa B2B & Comercio Exterior',
      title: 'Contacto y Solicitudes Operativas',
      subtitle:
        'Conecte con nuestra masía destilería en Vandellòs (El Baix Camp) o con la delegación portuaria de la ZAL 2 en Barcelona. Respuesta garantizada en menos de 24 horas hábiles.',
      office1Title: 'Sede Central & Bodega Histórica (Desde 1910)',
      office1Sub: 'Masía Can Mariana · Vandellòs',
      office2Title: 'Delegación Portuaria & Depósito Fiscal',
      office2Sub: 'ZAL 2 · Puerto de Barcelona',
      hoursTitle: 'Horario de Atención y Expediciones',
      hoursLine1: 'Lunes a Viernes: 08:00h – 18:30h CET',
      hoursLine2: 'Despacho aduanero y carga refrigerada: Operativo 24/7',
      formTitle: 'Formulario de Consulta Operativa',
      formSub: 'Indique sus datos corporativos para recibir propuesta logística u oferta comercial.',
      opTypeLabel: 'Ámbito de la operación',
      opTypes: [
        { value: 'cotitzacio-logistica', label: 'Cotización de Flete Refrigerado (Puerto de Tarragona / Barcelona)' },
        { value: 'exportacio-ratafia', label: 'Importación de Botellas Ratafina de Can Mariana' },
        { value: 'comanda-horeca', label: 'Suministro B2B para Canal Horeca y Restauración' },
        { value: 'mostres-sommeliers', label: 'Kit de Muestras Técnicas para Sumilleres' },
        { value: 'assessorament-duaner', label: 'Asesoramiento Aduanero (EMCS, DUA, FDA)' },
      ],
      nameLabel: 'Nombre y Apellidos',
      namePlaceholder: 'Ej.: Montserrat Puig i Bosch',
      companyLabel: 'Empresa / Restaurante',
      companyPlaceholder: 'Ej.: Maison Gourmet Madrid S.L.',
      emailLabel: 'Correo Electrónico Corporativo',
      emailPlaceholder: 'nombre@empresa.com',
      messageLabel: 'Consulta Operativa',
      messagePlaceholder:
        'Detalle el puerto o ciudad de destino, volumen estimado de botellas o palés, requisitos térmicos o dudas sobre despachos...',
      prefillPrefix: 'Solicitud sobre',
      submitBtn: 'Enviar Consulta Operativa',
      submittingBtn: 'Registrando solicitud...',
      gdprNote: 'Tratamiento confidencial de datos comerciales conforme al RGPD.',
      errName: 'Introduzca su nombre completo.',
      errCompany: 'Indique el nombre de la empresa u organización.',
      errEmailReq: 'El correo electrónico es obligatorio.',
      errEmailFmt: 'Introduzca un correo electrónico válido.',
      errMsg: 'Describa la consulta operativa (mínimo 10 caracteres).',
      successTag: 'Referencia de Expediente',
      successTitle: 'Consulta operativa registrada',
      successBody1: 'Gracias,',
      successBody2:
        'Nuestro equipo de exportación revisará la solicitud y le responderá en menos de 24 horas al correo',
      successDateLabel: 'Fecha de entrada',
      successOpLabel: 'Tipo de operación',
      resetBtn: 'Enviar otra consulta',
    },
    quote: {
      title: 'Cotizador Logístico Internacional',
      subtitle: 'Simulación orientativa de flete refrigerado y gestión aduanera desde Cataluña',
      preselected: 'Producto o servicio seleccionado:',
      originLabel: 'Hub de Origen',
      origins: [
        'Masía Can Mariana (Vandellòs, El Baix Camp)',
        'Puerto de Tarragona / Aeropuerto de Reus (Costa Daurada)',
        'Puerto de Barcelona (Terminal ZAL 2)',
      ],
      destLabel: 'Destino Internacional',
      dests: [
        'Francia · París / Lyon (UE)',
        'Italia · Milán / Roma (UE)',
        'Reino Unido · Puerto de Felixstowe (Londres)',
        'EE. UU. · Puerto de Nueva York / Newark',
        'Japón · Puerto de Tokio (NRT/HND)',
        'Singapur · Jurong Port Terminal',
      ],
      volumeLabel: 'Volumen de Carga (Palés Europeos)',
      palletsUnit: 'palés',
      bottlesUnit: 'botellas de 70 cl',
      scale1: '1 Palé (540 bot.)',
      scale2: '10 Palés (Grupaje)',
      scale3: '20 Palés (Contenedor FCL)',
      incotermLabel: 'Incoterm 2020',
      incoterms: [
        { value: 'CIF', label: 'CIF (Coste, seguro y flete hasta puerto)' },
        { value: 'DAP', label: 'DAP (Entregado en el almacén de destino)' },
        { value: 'DDP', label: 'DDP (Aranceles e impuestos incluidos)' },
        { value: 'FOB', label: 'FOB (Franco a bordo Puerto de Barcelona/Tarragona)' },
      ],
      reeferTitle: 'Cadena de Frío 14°C – 16°C',
      reeferSub: 'Contenedor Reefer sensorizado obligatorio',
      reeferIncluded: 'Incluido siempre',
      transitLabel: 'Tránsito estimado:',
      transitEU: '48 – 72 horas terrestres',
      transitSea: '18 – 24 días marítimos',
      costLabel: 'Coste logístico orientativo:',
      costNote: 'Sin impuestos especiales locales de destino',
      perBottle: '/ botella',
      cancelBtn: 'Cancelar',
      submitBtn: 'Solicitar Cotización Formal',
      generatingBtn: 'Preparando expediente...',
    },
    cart: {
      title: 'Su Pedido B2B / Gourmet',
      subtitle: 'Selección directa desde la bodega de Masía Can Mariana',
      emptyTitle: 'El pedido está vacío',
      emptyDesc: 'Añada cualquiera de nuestras ediciones oficiales para solicitar reserva o expedición.',
      exploreBtn: 'Ver Colección',
      subtotalLabel: 'Subtotal estimado (Ex-Works Vandellòs)',
      shippingNote: 'Se aplicarán tarifas de transporte refrigerado según destino.',
      removeBtn: 'Eliminar',
      checkoutBtn: 'Confirmar Reserva y Cotizar Envío',
      clearBtn: 'Vaciar pedido',
      orderConfirmedTitle: '¡Reserva transferida al formulario!',
      orderConfirmedDesc: 'Complete sus datos de contacto para cerrar el expediente.',
    },
    footer: {
      studentTitle: 'Aviso Académico y Legal de Proyecto Estudiantil',
      studentBody:
        'Esta es una web de prueba generada exclusivamente en el ámbito estudiantil con fines docentes y formativos. Todas las marcas, operaciones logísticas, contratos y tarifas tienen carácter ficticio.',
      brandDesc:
        'Licor tradicional catalán custodiado por el Dragón y la Senyera. Elaborado en Vandellòs (El Baix Camp) desde 1910 y exportado a temperatura controlada a todo el mundo.',
      locationLine: 'Vandellòs · El Baix Camp · Cataluña',
      navTitle: 'Navegación',
      hubsTitle: 'Sedes y Hubs',
      legalTitle: 'Marco Legal Ficticio',
      legalLinks: {
        avis: 'Aviso Legal',
        privacitat: 'Política de Privacidad (RGPD)',
        cookies: 'Política de Cookies',
        incoterms: 'Condiciones Incoterms 2020',
      },
      copyright: 'Todos los derechos reservados · Proyecto estudiantil.',
      bottomOrigin: 'Producto de Cataluña · Desde 1910',
    },
    legal: {
      reminder: 'Recordatorio: documentación ficticia de muestra para uso exclusivamente académico.',
      closeBtn: 'De acuerdo, cerrar',
      docs: {
        avis: {
          title: 'Aviso Legal (Documento Ficticio Estudiantil)',
          tag: 'Información General',
          body: [
            'Este sitio web es un prototipo educativo creado exclusivamente en el ámbito estudiantil para prácticas de diseño web y comercio internacional.',
            'Todas las referencias a Ratafina de Can Mariana S.L., el CIF B-17984421, precios y rutas de exportación son ficticias.',
          ],
        },
        privacitat: {
          title: 'Política de Privacidad (Simulada)',
          tag: 'RGPD (UE 2016/679)',
          body: [
            'Ningún dato introducido en este entorno de demostración se almacena en bases de datos reales ni se cede a terceros.',
            'Los formularios operan únicamente en el navegador local para validar la interacción de usuario.',
          ],
        },
        cookies: {
          title: 'Política de Cookies (Ficticia)',
          tag: 'Directiva ePrivacy',
          body: [
            'Este prototipo solo emplea almacenamiento técnico esencial de sesión para recordar el idioma y la selección de pedido.',
            'No se utilizan cookies publicitarias ni de seguimiento.',
          ],
        },
        incoterms: {
          title: 'Condiciones de Exportación (Incoterms 2020)',
          tag: 'Marco de Comercio Exterior',
          body: [
            'Las simulaciones de comercio exterior se estructuran según las reglas ICC Incoterms 2020 (FOB, CIF, DAP, DDP) y el sistema europeo de impuestos especiales EMCS.',
          ],
        },
      },
    },
  },

  ja: {
    nav: {
      inici: 'ホーム',
      serveis: 'コレクション & 物流',
      quisom: '歴史と産地',
      blog: 'ジャーナル',
      tracking: '配送状況',
      contacte: 'お問い合わせ',
      quoteCta: '見積もりを依頼',
      cartLabel: '注文',
      brandSubline: 'カタルーニャ伝統リキュール',
      mobileTagline: 'Can Mariana（バンデリョス）· 輸出窓口: +34 977 82 44 22',
    },
    hero: {
      originKicker: 'Masía Can Mariana · バンデリョス（El Baix Camp）· 1910年創業',
      heritageLine: '最高級カタルーニャ・リキュール & 国際定温物流',
      headlinePrefix: 'カタルーニャの伝統が息づく至高の一滴を世界へ：',
      headlineAccent: 'Ratafina de Can Mariana',
      headlineSuffix: '精密な国際貿易とともにお届けします。',
      subtitle:
        '1910年の創業以来、カタルーニャ・バンデリョスにて聖ヨハネの夜に手摘みした青クルミと野草を40日間の天日・夜露熟成（Sol i Serena）で仕込んでいます。竜と四本縞の伝統のエンブレムのもと、熟練のクラフトマンシップと15°Cリーファー定温輸送・通関技術を融合させました。',
      primaryCta: '見積もりを依頼',
      secondaryCta: 'サービス一覧',
      trust1: 'EMCS物品税コンプライアンス・ロット完全追跡',
      trust2: '14°C〜16°C 遠隔監視リーファーコンテナ輸送',
      showcaseTitle: 'セラーコレクション · 公式エディション',
      tabDrac: '黒竜 グラン・レセルバ',
      tabTradicio: 'クラシック トラディション',
      viewArt: '伝統ラベルを見る',
      dracTitle: 'グラン・レセルバ 黒竜 · 31% vol.',
      dracSub: '百年オーク樽で36ヶ月熟成 · 1910年レシピ',
      tradicioTitle: 'クラシック トラディション · 28% vol.',
      tradicioSub: '40日間 Sol i Serena熟成 · カタルーニャ赤い封蝋',
      footerNote: 'カタルーニャの竜と四本縞（セニェーラ）の守護',
      metrics: {
        val1: '1910年創業',
        label1: 'Masia Can Mariana',
        desc1: 'バンデリョス（バイシュ・カンプ）で四代続く伝統。',
        val2: '40日間',
        label2: 'Sol i Serena熟成',
        desc2: '聖ヨハネの青クルミを使った自然天日・夜露浸漬。',
        val3: '14°C – 16°C',
        label3: 'リーファー定温網',
        desc3: '最終荷受地まで途切れない温度管理輸送。',
        val4: '28カ国以上',
        label4: 'グルメ輸出実績',
        desc4: 'タラゴナ港 & バルセロナ港 ZAL 2 直結ハブ。',
      },
    },
    catalog: {
      kicker: 'グルメ限定品 & B2B直接仕入れ',
      title: 'Can Mariana ラタフィア・コレクション',
      subtitle:
        'バンデリョスの蒸溜所から贈る3つの珠玉のキュヴェ。金箔押しラベル、歴史的な羊皮紙風化粧箱、焼印入り木箱に収め、ミシュラン星付きレストランや海外インポーターへお届けします。',
      b2bNote: '飲食店・輸入業者向けB2B卸価格 · 1本単位または6本入りケースから承ります。',
      requestPriceList: '輸出向け価格表を請求する',
      agingLabel: '熟成期間',
      botanicalsLabel: 'ボタニカル',
      herbsUnit: '種の薬草・青クルミ',
      b2bPriceLabel: 'B2B卸価格',
      retailLabel: '参考小売価格',
      tastingSheetBtn: 'テイスティング情報',
      addToCartBtn: '注文リストに追加',
      addedFeedback: '追加済み',
      viewArtBtn: '拡大表示',
      tastingModalHeading: 'マスターディスティラーのテイスティングノート',
      botanicalsHeading: 'バイシュ・カンプ & リャベリア山脈産ボタニカル',
      pairingHeading: 'おすすめのペアリング',
      originLabel: '原産地',
      abvLabel: 'アルコール度数',
      closeBtn: '閉じる',
      requestSampleBtn: 'B2Bサンプルを請求',
      items: [
        {
          id: 'ratafina-can-mariana-gran-reserva-drac',
          name: 'Ratafina de Can Mariana · グラン・レセルバ 黒竜',
          edition: '黒と金の伝統ラグジュアリー版 · 1910年創業',
          alcoholPercent: 31,
          aging: '百年オーク樽にて36ヶ月長期熟成',
          volume: '700 ml',
          priceB2B: '€26.50 / 本',
          unitPriceNum: 26.5,
          priceRetail: '€52.00',
          description:
            '当セラー最高峰のリザーブ。伝統の竜、聖ジョージの十字、金色の四本縞を冠し、百年もののオーク樽で3年間熟成。ローストしたバイシュ・カンプ産クルミ、カカオ、ドライフィグ、銘木の深遠な香りが広がります。',
          herbsCount: 48,
          tastingNotes: [
            'アンティークゴールドの輝きを帯びた深いダークアンバー',
            'トーストしたオーク、イナゴマメ、焙煎珈琲とセイロンシナモン',
            '野生ローズマリーの清涼感が続く長い余韻',
          ],
          pairing: [
            'アグラムント産カカオ85%ダークチョコレート（海塩添え）',
            '山岳熟成のアルチザン・ブルーチーズ',
          ],
          botanicals: [
            'バンデリョス産 聖ヨハネの青クルミ',
            'セントジョーンズワート',
            'レモンバーベナ',
            'スターアニス',
            '山セージ・サボリー',
            'セイロンシナモン',
          ],
          origin: 'Masia Can Mariana, バンデリョス（カタルーニャ）',
          image: GRAN_RESERVA_DRAC_IMAGE,
          labelArt: ETIQUETA_HERALDICA_DRAC,
        },
        {
          id: 'ratafina-can-mariana-tradicio-vintage',
          name: 'Ratafina de Can Mariana · クラシック トラディション',
          edition: '伝統の羊皮紙風ケース & 赤封蝋 · 1910年レシピ',
          alcoholPercent: 28,
          aging: '18ヶ月 Sol i Serena & 木製大桶熟成',
          volume: '700 ml',
          priceB2B: '€16.20 / 本',
          unitPriceNum: 16.2,
          priceRetail: '€32.50',
          description:
            'カタルーニャの食後酒文化の真髄。騎士の兜と黄金の竜、聖ジョージの十字、セニェーラを刻んだ赤い封蝋をあしらった格調高い羊皮紙風化粧箱でお届けします。',
          herbsCount: 42,
          tastingNotes: [
            'みずみずしい青クルミと摘みたてハーブの華やかな香り',
            'エルダーフラワー、レモンバーム、タイムの花のようなニュアンス',
            'ビロードのようになめらかで温かく調和のとれた口当たり',
          ],
          pairing: [
            'バイシュ・カンプ産アーモンド＆ヘーゼルナッツのカルキニョリス',
            '香ばしくキャラメリゼしたクレマ・カタラーナ',
          ],
          botanicals: [
            '聖ヨハネの青クルミ',
            'リャベリア山脈のレモンタイム',
            'バンデリョスのエルダーフラワー',
            'ペニーロイヤル & ペパーミント',
            'コリアンダー & ビターオレンジ果皮',
          ],
          origin: 'リャベリア山脈 & バンデリョス（El Baix Camp）',
          image: TRADICIO_CLASSICA_IMAGE,
          labelArt: ETIQUETA_VINTAGE,
        },
        {
          id: 'ratafina-can-mariana-seleccio-drac-b2b',
          name: 'Ratafina de Can Mariana · 特製木箱入りエディション',
          edition: '焼印入りダークオーク木箱 · 輸出セレクト仕様',
          alcoholPercent: 30,
          aging: 'シリアルナンバー入り・輸出定温認証ロット',
          volume: 'ボトル + 特製木箱 (700 ml)',
          priceB2B: '€34.00 / 箱',
          unitPriceNum: 34.0,
          priceRetail: '€68.00',
          description:
            'Can Marianaの伝統ある竜の「R」を焼き印した重厚なダーク木箱に収めた贈答・コレクション仕様。エグゼクティブギフト、高級百貨店・専門店、ソムリエセレクション向けに設計されています。',
          herbsCount: 48,
          tastingNotes: [
            '透明感のあるマホガニー色の構築的なボディ',
            '温かなスパイスと熟した青クルミの絶妙な均衡',
            '長距離海上輸送に適した耐衝撃・断熱パッケージ',
          ],
          pairing: [
            '高級パティスリーおよびグランクリュ・チョコレート',
            'プライベートテイスティングや公式レセプション',
          ],
          botanicals: [
            'バイシュ・カンプ産48種ボタニカルの完全浸漬',
            'バンデリョス山地の青クルミ',
          ],
          origin: 'Masia Can Mariana & バルセロナ港 ZAL 2',
          image: CAIXA_FUSTA_IMAGE,
          labelArt: CAIXA_FUSTA_IMAGE,
        },
      ],
    },
    services: {
      kicker: 'ロジスティクス & 国際貿易オペレーション',
      title: '国際輸出・3つの具体的な物流プロダクト',
      subtitle:
        'バンデリョス製造拠点でのEUR-EPALパレット規格化・TARIC分類から、EMCS酒税免税リーファー海上輸送、欧州保税倉庫クロスドッキングまで国際貿易実務を一貫設計します。',
      servicePrefix: '物流プロダクト',
      techRefLabel: '管理番号',
      customsLabel: 'TARIC / 準拠規格',
      highlightsLabel: '主要国際物流・通関スペック',
      detailsBtn: '技術仕様書',
      quoteBtn: '見積もり',
      modalSpecsTitle: '国際貿易・ロジスティクス技術パラメータ',
      modalReqsTitle: '含まれる通関・酒税・梱包プロトコル',
      requestOpBtn: 'この業務を依頼する',
      items: [
        {
          id: 'ratafia-reserva-export',
          number: '01',
          technicalRef: 'CM-LOG-01 · EXP-PACK',
          customsCode: 'TARIC 2208.70.10 · GS1-128',
          title: '輸出向け梱包・EURパレット標準化 & 各国ラベル法規認証',
          shortDesc:
            'TARIC 2208.70.10品目分類、EUR-EPAL（1200×800 mm）積付設計、ISTA-3A耐衝撃梱包、およびEU・米国FDA/TTB・日本JFIR法定ラベル作成。',
          fullDesc:
            'バンデリョス瓶詰工場起点の輸出物流プロダクト。40日間の自然熟成と最大36ヶ月オーク樽熟成を経た製品を、6本入りISTA-3A耐衝撃仕切り付強化カートンに梱包し、コーナーガード付シュリンク包装およびGS1-128 / SSCCバーコードで完全トレーサビリティ化します。',
          image: SERVICE_1_IMAGE,
          badge: '貨物ユニット & 法令遵守',
          features: [
            '認証EUR-EPALパレット積載（1200×800×1420 mm）：4段×15箱（計60箱 / 360本 · 総重量約680 kg）',
            'HS/TARIC分類 2208.70.10（アルコール度数28%–31% vol.・2L以下容器リキュール）',
            '多国間法定表示認証：EU規則1169/2011、米国TTB/COLA、日本食品衛生法(JFIR)準拠日本語一括表示',
            '非特恵原産地証明書、成分分析表、SSCCロット単位トレーサビリティ発行',
          ],
          specs: [
            { label: '標準貨物単位', value: 'EUR-EPAL 1200×800 mm (680 kg)' },
            { label: 'TARICコード', value: '2208.70.10 (28%–31% vol.)' },
            { label: '梱包仕様', value: 'ISTA-3A · コーナー補強 + GS1-128' },
            { label: '適合規格', value: 'EU 1169/2011 · TTB · 日本JFIR' },
          ],
        },
        {
          id: 'logistica-cadena-fred',
          number: '02',
          technicalRef: 'CM-LOG-02 · RFR-EMCS',
          customsCode: 'ISO 1AAA Reefer · EMCS / e-DA',
          title: '15°C定温リーファー海上輸送 & EMCS酒税免税通関',
          shortDesc:
            'EN 12830センサー搭載20’ / 40’ハイキューブ・リーファー（14°C–16°C）海上輸送、EMCS (e-DA / ARC)免税移動、輸出DUA 1000・Clean B/L手配。',
          fullDesc:
            '温度管理と酒税（II.EE.）手続きを統合した国際一貫輸送。全輸送区間で14.0°C〜16.0°C（±0.3°C・湿度65%）を維持するISOリーファーコンテナのみを使用し、協会貨物約款ICC(A)全危険担保のもと、タラゴナ港およびバルセロナ港ZAL 2から発送します。',
          image: SERVICE_2_IMAGE,
          badge: 'FCL / LCL リーファー & 通関',
          features: [
            'ISO 1AAA 20’RF（EUR 11枚）/ 40’HCRF（EUR 23枚）コンテナを14°C–16°C・65%RH管理（EN 12830記録計付）',
            '酒税製造免許番号（CAE）に基づくEMCS / e-DA電子酒税免税移動およびARC参照番号発行',
            '輸出通関DUA（手続コード1000）、無故障船積船荷証券（Clean On Board B/L）、EUR-1 / 日EU EPA REX証明',
            'Incoterms® 2020（EXW, FCA, FOB, CIF, DDP）対応・Institute Cargo Clauses (A) 貨物海上保険付保',
          ],
          specs: [
            { label: '温度安定帯', value: '14°C–16°C (±0.3°C · 65% RH)' },
            { label: 'FCL積載容量', value: '11 EUR (20’RF) / 23 EUR (40’HC)' },
            { label: '酒税・通関', value: 'CAE · EMCS (ARC) · DUA 1000' },
            { label: '拠点・保険', value: 'BCN ZAL2 / TGN · ICC (A)' },
          ],
        },
        {
          id: 'distribucio-horeca-b2b',
          number: '03',
          technicalRef: 'CM-LOG-03 · DDA-B2B',
          customsCode: 'Incoterms® DDP/DAP · 保税DDA倉庫',
          title: '保税倉庫（DDA）クロスドッキング & B2B広域流通網',
          shortDesc:
            '欧州・海外ハブの保税倉庫を活用した15°C定温混載LTL（EU域内48–72時間配送）および輸入者向けDDP関税込ドア・ツー・ドア納品。',
          fullDesc:
            '世界28カ国以上のインポーター・星付きレストラン向けB2B高密度配送網。パリ（ランジス）・ミラノ・ロッテルダム・ロンドン・横浜・ニューアークの保税倉庫でのクロスドッキングにより、最終販売時点まで関税・酒税の納付を繰り延べできます。',
          image: SERVICE_3_IMAGE,
          badge: '保税倉庫 & 15°C LTL混載',
          features: [
            '保税・酒税免税倉庫（DDA）ネットワークによる15°C定温LTL小口ピッキング・混載配送',
            'EU域内陸送リードタイム48–72時間、バルセロナ港–横浜・東京定期航路28–34日',
            'DDP条件での関税・各国酒税・付加価値税一括代行納付、またはDAP/CIFダイレクト引渡し',
            'EDI電子書類連携、多通貨建パッキングリスト（EUR/USD/JPY）およびソムリエ評価キット支給',
          ],
          specs: [
            { label: 'リードタイム', value: 'EU 48–72h / アジア海上 28–34日' },
            { label: '在庫スキーム', value: '保税倉庫 DDA · クロスドック' },
            { label: 'B2B配送単位', value: '15°C定温LTL（1箱〜FCL）' },
            { label: '建値・決済通貨', value: 'DDP / DAP · EUR, USD, JPY' },
          ],
        },
      ],
    },
    about: {
      kicker: '風土と歴史 · 1910年創業',
      titleLine1: 'バンデリョス（El Baix Camp）に根ざし、',
      titleAccent: '世界最高峰の食卓へ。',
      p1: '1910年、バンデリョスの地中海沿岸山脈とリャベリア山脈に抱かれた家族経営のマシア「Can Mariana」にて創業。一世紀以上にわたり、カタルーニャの土地への敬意を込めた秘伝のレシピを守り続けています。',
      p2: '毎年6月24日の聖ヨハネの夜、柔らかな青クルミと48種類の野生ボタニカル（レモンバーベナ、レモンタイム、セージ、サボリー、エルダーフラワー等）を手摘みし、40昼夜にわたり太陽と夜露のもとで自然浸漬させた後、百年オーク樽で熟成させます。',
      p3: '頭文字「R」を冠する伝統の竜とセニェーラの四本縞は、揺るぎない品質への誓いの証です。タラゴナ港とバルセロナ港から、カタルーニャ本来の気品を世界中のセラーへ届けています。',
      imageAlt: 'バンデリョスの山々、リャベリア山脈とバイシュ・カンプの風景',
      crestSubtitle: '当家伝統のエンブレム',
      crestDesc: '地中海の森と1910年秘伝製法を四代にわたり守り続ける守護の象徴。',
      pillars: [
        { title: '聖ヨハネの夜の収穫', desc: 'リャベリア山脈の青クルミと野生ハーブを手摘み。' },
        { title: '40日間の Sol i Serena', desc: 'バイシュ・カンプの海風と陽光による自然浸漬。' },
        { title: 'タラゴナから世界へ', desc: '28カ国以上へ結ぶ認証済み定温コールドチェーン。' },
      ],
    },
    blog: {
      kicker: 'Can Mariana 年代記',
      title: '風土・伝統・国際貿易ジャーナル',
      subtitle:
        'バイシュ・カンプのボタニカル文化、伝統の竜が持つ意味、そしてクラフトリキュールの定温国際物流技術に関するコラム。',
      readArticle: '記事を読む',
      authorPrefix: '執筆：',
      editorialNoteTitle: '輸出部門からのご案内',
      editorialNoteBody:
        '通関書類、アルコール分析証明書、ワイン・スピリッツリスト向けサンプルをご希望の際は、お問い合わせフォームよりバンデリョス本社またはバルセロナ港事務所までご連絡ください。',
      closeBtn: '記事を閉じる',
      posts: [
        {
          id: 'simbologia-drac-can-mariana',
          title: 'Can Marianaの竜：伝統と大地の守護者',
          date: '2026年11月12日',
          readTime: '4分',
          category: '伝統 & 歴史',
          excerpt:
            'なぜ有翼の竜がRatafinaの「R」に絡みつくのか。聖ジョージの伝説、バンデリョスの峰々、1910年レシピの深い結びつき。',
          content: [
            'カタルーニャの伝統において、竜は大自然が育む希少な宝を守る高貴な守護者です。Can Marianaの竜と「R」の組み合わせは、バンデリョスの険しい山並みと四代続く家族の意志への敬意を表しています。',
            '羊皮紙風クラシックラベルから黒竜グラン・レセルバに至るまで、竜とセニェーラは工業的妥協を許さない当家の証です。',
          ],
          author: 'Eudald Mariana i Puig · 四代目当主',
        },
        {
          id: 'nit-sant-joan-herbes-remeieres',
          title: 'バンデリョスの聖ヨハネの夜：青クルミと48種のボタニカル',
          date: '2026年6月24日',
          readTime: '5分',
          category: '文化 & テロワール',
          excerpt:
            '夏至の夜明け、リャベリア山脈で摘まれた果実と薬草がガラス瓶に仕込まれ、40日間の天日・夜露熟成が始まります。',
          content: [
            '青クルミは内の殻が硬くなる前、針が通る聖ヨハネの日に摘み取る必要があります。早朝にローズマリー、タイム、レモンバーベナ、エルダーフラワーと共に仕込まれます。',
            '7月の強い日差しと地中海からの夜風の寒暖差が、化学的抽出に頼らない澄んだ芳香を引き出します。',
          ],
          author: 'Jordi Colomer i Mas · マスターディスティラー',
        },
        {
          id: 'cadena-fred-exportacio-licors',
          title: '香りを損なわず海を越える：世界へ繋ぐ15°Cコールドチェーン',
          date: '2026年8月18日',
          readTime: '6分',
          category: '物流 & 輸出',
          excerpt:
            'クラフトラタフィアがタラゴナ・バルセロナから東京やニューヨークまで定温リーファー輸送を必要とする理由。',
          content: [
            '手造りのラタフィアはポリフェノールと天然精油を豊富に含む生きた浸漬酒です。通常のドライコンテナで赤道付近を通過すると庫内は50°Cを超え、繊細な花の香りが損なわれます。',
            '当社は14°C〜16°Cに遠隔監視されたリーファー輸送のみを採用し、バンデリョスの地下セラーそのままの鮮度を世界中のグラスにお届けします。',
          ],
          author: 'Clara Puigdevall · 国際オペレーション統括',
        },
      ],
    },
    contact: {
      kicker: 'B2B直接窓口 & 国際貿易デスク',
      title: 'お問い合わせ・業務ご依頼',
      subtitle:
        'バンデリョス蒸溜所本社（El Baix Camp）またはバルセロナ港 ZAL 2 事務所へ直接ご連絡いただけます。24営業時間以内に必ずご返信いたします。',
      office1Title: '本社 & 歴史的蒸溜所（1910年創業）',
      office1Sub: 'Masia Can Mariana · バンデリョス',
      office2Title: '港湾事務所 & 保税倉庫',
      office2Sub: 'ZAL 2 · バルセロナ港',
      hoursTitle: '営業時間・出荷体制',
      hoursLine1: '月曜〜金曜：08:00 – 18:30（中央ヨーロッパ時間 CET）',
      hoursLine2: '通関手続き・定温貨物出荷：24時間365日稼働',
      formTitle: '業務お問い合わせフォーム',
      formSub: '物流見積もりやB2B取引条件をご希望の方は法人情報をご入力ください。',
      opTypeLabel: 'ご希望の業務内容',
      opTypes: [
        { value: 'cotitzacio-logistica', label: '定温海上・航空輸送の見積依頼（タラゴナ港 / バルセロナ港）' },
        { value: 'exportacio-ratafia', label: 'Ratafina de Can Mariana の輸入・卸取引' },
        { value: 'comanda-horeca', label: 'レストラン・ホテル（Horeca）向けB2B供給' },
        { value: 'mostres-sommeliers', label: 'ソムリエ向け技術試飲サンプルキット請求' },
        { value: 'assessorament-duaner', label: '酒税・通関相談（EMCS, DUA, 日本輸入規制）' },
      ],
      nameLabel: 'ご担当者様氏名',
      namePlaceholder: '例：山田 太郎 / Montserrat Puig',
      companyLabel: '貴社名 / 店舗名',
      companyPlaceholder: '例：Tokyo Fine Spirits Co., Ltd.',
      emailLabel: '法人メールアドレス',
      emailPlaceholder: 'name@company.co.jp',
      messageLabel: 'お問い合わせ詳細',
      messagePlaceholder:
        '仕向港（例：東京港・横浜港）や都市名、想定発注数量（本数・パレット数）、温度管理要件、通関に関するご質問をご記入ください...',
      prefillPrefix: '対象案件',
      submitBtn: '業務問い合わせを送信',
      submittingBtn: '送信処理中...',
      gdprNote: 'ご入力いただいた法人情報はEU GDPRに基づき厳重に管理されます。',
      errName: 'お名前をご入力ください。',
      errCompany: '貴社名または団体名をご入力ください。',
      errEmailReq: 'メールアドレスは必須項目です。',
      errEmailFmt: '有効なメールアドレスをご入力ください。',
      errMsg: 'お問い合わせ内容を10文字以上でご記入ください。',
      successTag: '受付番号',
      successTitle: 'お問い合わせを受け付けました',
      successBody1: 'ありがとうございます、',
      successBody2: '様。輸出担当チームが内容を確認のうえ、24時間以内に以下のメールアドレスへご連絡いたします：',
      successDateLabel: '受付日時',
      successOpLabel: '業務種別',
      resetBtn: '別のお問い合わせを送る',
    },
    quote: {
      title: '国際物流コスト概算シミュレーター',
      subtitle: 'カタルーニャ発・定温輸送および通関費用の即時試算',
      preselected: '選択中の商品・サービス：',
      originLabel: '出荷ハブ（カタルーニャ）',
      origins: [
        'Masia Can Mariana（バンデリョス / El Baix Camp）',
        'タラゴナ港 / レウス空港（コスタ・ダウラーダ）',
        'バルセロナ港（ZAL 2 ターミナル）',
      ],
      destLabel: '国際仕向地',
      dests: [
        'フランス · パリ / リヨン（EU）',
        'イタリア · ミラノ / ローマ（EU）',
        'イギリス · フェリクストウ港（ロンドン）',
        'アメリカ · ニューヨーク / ニューアーク港',
        '日本 · 東京港 / 成田・羽田（NRT/HND）',
        'シンガポール · ジュロン港ターミナル',
      ],
      volumeLabel: '貨物ボリューム（ユーロパレット）',
      palletsUnit: 'パレット',
      bottlesUnit: '本 (700ml)',
      scale1: '1 パレット (540本)',
      scale2: '10 パレット (混載LCL)',
      scale3: '20 パレット (満載FCL)',
      incotermLabel: 'インコタームズ 2020',
      incoterms: [
        { value: 'CIF', label: 'CIF（運賃・保険料込：仕向港まで）' },
        { value: 'DAP', label: 'DAP（仕向地指定倉庫渡し）' },
        { value: 'DDP', label: 'DDP（関税込持込渡し）' },
        { value: 'FOB', label: 'FOB（バルセロナ/タラゴナ港本船渡し）' },
      ],
      reeferTitle: '14°C – 16°C コールドチェーン',
      reeferSub: '遠隔温度監視付きリーファーコンテナ（必須）',
      reeferIncluded: '標準付帯',
      transitLabel: '想定輸送日数：',
      transitEU: '48 – 72時間（陸送）',
      transitSea: '18 – 24日間（海上輸送）',
      costLabel: '物流費用概算：',
      costNote: '現地輸入関税・酒税・消費税は別途となります',
      perBottle: '/ 1本あたり',
      cancelBtn: 'キャンセル',
      submitBtn: '正式見積もりを依頼',
      generatingBtn: '案件を作成中...',
    },
    cart: {
      title: 'B2B / グルメ注文リスト',
      subtitle: 'Masia Can Mariana セラーからの直接割当',
      emptyTitle: '注文リストは空です',
      emptyDesc: '在庫確保や定温輸送の見積もりをご希望のエディションを追加してください。',
      exploreBtn: 'コレクションを見る',
      subtotalLabel: '概算小計（バンデリョス工場渡し EXW）',
      shippingNote: '仕向地に応じた定温輸送料金が別途加算されます。',
      removeBtn: '削除',
      checkoutBtn: '予約を確定して送料見積もりへ進む',
      clearBtn: 'リストを空にする',
      orderConfirmedTitle: '注文内容をフォームへ転送しました',
      orderConfirmedDesc: '下記の連絡先フォームをご入力のうえ送信を完了してください。',
    },
    footer: {
      studentTitle: '学術・学生プロジェクトに関するお知らせ',
      studentBody:
        '本サイトは、Webデザインおよび国際貿易の学習を目的として学生環境で制作されたテスト用プロトタイプです。掲載されているブランド、物流手配、契約および価格はすべて架空のものです。',
      brandDesc:
        '竜とセニェーラに守られたカタルーニャの伝統リキュール。1910年よりバンデリョス（El Baix Camp）で製造し、定温管理のもと世界へ輸出しています。',
      locationLine: 'バンデリョス · El Baix Camp · カタルーニャ',
      navTitle: 'ナビゲーション',
      hubsTitle: '拠点・物流ハブ',
      legalTitle: '架空の法的情報',
      legalLinks: {
        avis: '法的通知（特定商取引表記風）',
        privacitat: 'プライバシーポリシー（GDPR）',
        cookies: 'クッキーポリシー',
        incoterms: 'インコタームズ 2020 条件',
      },
      copyright: 'All rights reserved · 学生制作プロジェクト',
      bottomOrigin: 'カタルーニャ産 · 1910年創業',
    },
    legal: {
      reminder: 'ご注意：本ドキュメントは学術評価用の架空サンプルです。',
      closeBtn: '確認して閉じる',
      docs: {
        avis: {
          title: '法的通知（学生プロジェクト用架空文書）',
          tag: '一般情報',
          body: [
            '本ウェブサイトは、フロントエンド開発および国際貿易の実習を目的として制作された教育用プロトタイプです。',
            'Ratafina de Can Mariana S.L.、納税番号 B-17984421、各種料金および輸出ルートはすべて架空の設定です。',
          ],
        },
        privacitat: {
          title: 'プライバシーポリシー（シミュレーション）',
          tag: 'GDPR (EU 2016/679)',
          body: [
            '本デモ環境に入力されたデータは本番サーバーに保存されず、第三者へ提供されることもありません。',
            'フォーム送信はお使いのブラウザ内のみでローカル処理されます。',
          ],
        },
        cookies: {
          title: 'クッキーポリシー（架空）',
          tag: 'ePrivacy指令',
          body: [
            '言語設定および注文リストの状態を保持するために、ブラウザ内の必要最小限の状態管理のみを使用します。',
            '広告・追跡目的のCookieは一切使用しておりません。',
          ],
        },
        incoterms: {
          title: '輸出取引条件（Incoterms 2020）',
          tag: '国際貿易規定',
          body: [
            '本サイトの国際輸送シミュレーションは、国際商業会議所（ICC）のインコタームズ2020（FOB, CIF, DAP, DDP）およびEU EMCS酒税管理制度に準拠した学習モデルです。',
          ],
        },
      },
    },
  },
};
