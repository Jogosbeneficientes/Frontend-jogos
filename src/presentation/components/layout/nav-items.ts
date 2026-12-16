import { Grid3X3, HandHeart, Heart, Ticket, type LucideIcon } from 'lucide-react';

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

// Novo item de menu = nova linha aqui; o Header não muda.
export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/inicio', label: 'Início', icon: Heart },
  { href: '/rifas', label: 'Rifas', icon: Ticket },
  { href: '/vaquinha', label: 'Vaquinha', icon: HandHeart },
  { href: '/bingo', label: 'Bingo', icon: Grid3X3 },
];
