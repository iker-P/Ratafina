export type Language = 'ca' | 'es' | 'en' | 'fr' | 'it' | 'ja';

export interface ServiceItem {
  id: string;
  number: string;
  technicalRef: string;
  customsCode: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  badge: string;
  features: string[];
  specs: { label: string; value: string }[];
}

export interface CatalogItem {
  id: string;
  name: string;
  edition: string;
  alcoholPercent: number;
  aging: string;
  volume: string;
  priceB2B: string;
  unitPriceNum: number;
  priceRetail: string;
  description: string;
  herbsCount: number;
  tastingNotes: string[];
  pairing: string[];
  botanicals: string[];
  origin: string;
  image: string;
  labelArt?: string;
}

export interface CartItem {
  productId: string;
  name: string;
  edition: string;
  unitPrice: number;
  quantity: number;
  image: string;
  volume: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: string[];
  author: string;
}

export interface ContactFormState {
  nom: string;
  empresa: string;
  correu: string;
  consultaOperativa: string;
  tipusOperacio: string;
}
