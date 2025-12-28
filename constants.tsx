
import { Workout, Product } from './types';

export const WORKOUTS: Workout[] = [
  {
    id: '1',
    title: 'Full Body Explosif',
    level: 'Débutant',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    description: 'Un programme complet pour stimuler l\'ensemble du corps et brûler un maximum de calories.',
    category: 'Full Body'
  },
  {
    id: '2',
    title: 'Push Day: Force & Volume',
    level: 'Intermédiaire',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    description: 'Focus sur les pectoraux, les épaules et les triceps pour une carrure puissante.',
    category: 'PPL'
  },
  {
    id: '3',
    title: 'Leg Day Infernal',
    level: 'Avancé',
    duration: '75 min',
    image: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=800&q=80',
    description: 'Dépassez vos limites avec cette séance axée sur la puissance des jambes.',
    category: 'Split'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Whey Isolate Gold',
    price: '49.99 €',
    image: 'https://images.unsplash.com/photo-1593092438091-455551c4851d?w=400&q=80',
    category: 'Suppléments',
    rating: 4.8,
    affiliateUrl: '#'
  },
  {
    id: 'p2',
    name: 'Bandes de Résistance Elite',
    price: '24.50 €',
    image: 'https://images.unsplash.com/photo-1517130038641-a774d04afb3c?w=400&q=80',
    category: 'Équipement',
    rating: 4.5,
    affiliateUrl: '#'
  },
  {
    id: 'p3',
    name: 'Créatine Monohydrate Pure',
    price: '19.90 €',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80',
    category: 'Suppléments',
    rating: 4.9,
    affiliateUrl: '#'
  }
];
