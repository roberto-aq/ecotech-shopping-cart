import type { IconType } from 'react-icons';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  alt: string;
  description: string;
  icon: IconType;
  iconLabel: string;
  badge?: string;
  badgeColor?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
