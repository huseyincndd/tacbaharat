export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export enum SectionId {
  HOME = 'home',
  ABOUT = 'hakkimizda',
  PRODUCTS = 'urunler',
  CONTACT = 'iletisim'
}

