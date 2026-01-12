
import { Product, Modifier } from './types';

export const MODIFIERS: Modifier[] = [
  { id: 'm1', name: 'Ruban en Soie Signature', price: 1500, type: 'extra' },
  { id: 'm2', name: 'Carte Calligraphiée à la Main', price: 2500, type: 'extra' },
  { id: 'm3', name: 'Cire à Cacheter Or', price: 1000, type: 'extra' },
  { id: 'm4', name: 'Discrétion Totale (Sans Facture)', price: 0, type: 'remove' },
];

export const STORE_ITEMS: Product[] = [
  {
    id: 'i1',
    name: 'Champagne Laurent-Perrier Brut Luxe',
    price: 45000,
    category: 'Anniversaire de Mariage',
    images: [
      'https://images.unsplash.com/photo-1594460541474-3c8d3f823b14?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Une cuvée de prestige aux notes d\'agrumes et de fleurs blanches. Parfait pour célébrer vos noces.',
    rating: 4.9,
    dispatchTime: 12,
    contents: ['Bouteille 75cl', 'Étui de Protection Luxe'],
    isPack: false
  },
  {
    id: 'i2',
    name: 'Gâteau d\'Anniversaire Artisanal Or',
    price: 25000,
    category: 'Anniversaire',
    images: [
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Une création pâtissière unique pour un jour inoubliable, décorée à la feuille d\'or.',
    rating: 5.0,
    dispatchTime: 24,
    contents: ['Gâteau 8 parts', 'Bougies Signature Or'],
    isPack: false
  },
  {
    id: 'i3',
    name: 'Bouquet "Pardon Éternel"',
    price: 18000,
    category: 'Demande de Pardon',
    images: [
      'https://images.unsplash.com/photo-1522673607200-164883212c2f?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Des fleurs blanches et pures pour exprimer vos regrets avec la plus grande élégance.',
    rating: 4.8,
    dispatchTime: 12,
    contents: ['Lys impériaux', 'Roses avalanche', 'Carte de message calligraphiée'],
    isPack: false
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: "L'Union Sacrée",
    price: 125000,
    category: 'Mariage',
    images: [
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1594460541474-3c8d3f823b14?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Le coffret ultime pour les nouveaux mariés, alliant champagne millésimé et souvenirs éternels.',
    rating: 5.0,
    dispatchTime: 24,
    contents: ['Champagne Millésimé', 'Album photo en cuir', 'Duo de flûtes cristal'],
    isPack: true
  },
  {
    id: 'p2',
    name: "La Consécration Académique",
    price: 55000,
    category: 'Diplôme',
    images: [
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Marquez le début d\'une grande carrière avec ce pack d\'excellence.',
    rating: 4.9,
    dispatchTime: 24,
    contents: ['Stylo plume haut de gamme', 'Porte-documents cuir', 'Assortiment de chocolats'],
    isPack: true
  },
  {
    id: 'p3',
    name: "Passion Intense",
    price: 85000,
    category: 'Déclaration d\'Amour',
    images: [
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Quand les mots manquent, laissez la passion s\'exprimer par le prestige.',
    rating: 5.0,
    dispatchTime: 12,
    contents: ['Boîte de 50 roses éternelles', 'Bijou de créateur local', 'Parfum signature'],
    isPack: true
  }
];
