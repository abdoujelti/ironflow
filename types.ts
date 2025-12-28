
export interface Workout {
  id: string;
  title: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  duration: string;
  image: string;
  description: string;
  category: 'Full Body' | 'Split' | 'PPL' | 'Cardio';
}

export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  category: 'Suppléments' | 'Équipement' | 'Vêtements';
  rating: number;
  affiliateUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
