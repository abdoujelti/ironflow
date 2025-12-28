
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 hover:border-zinc-600 transition-all">
      <img src={product.image} alt={product.name} className="w-full h-40 object-contain mb-4 rounded-lg bg-white/5" />
      <div className="text-xs text-zinc-500 mb-1 uppercase tracking-wider">{product.category}</div>
      <h4 className="font-bold text-white mb-2 line-clamp-1">{product.name}</h4>
      <div className="flex items-center justify-between mb-4">
        <span className="text-red-500 font-bold">{product.price}</span>
        <div className="flex items-center gap-1">
          <svg className="w-3 h-3 text-yellow-500 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
          <span className="text-xs text-zinc-400">{product.rating}</span>
        </div>
      </div>
      <a href={product.affiliateUrl} target="_blank" rel="noopener noreferrer" className="block text-center w-full py-2 bg-white text-black text-sm font-bold rounded-lg hover:bg-zinc-200 transition-colors">
        Acheter sur Amazon
      </a>
    </div>
  );
};

export default ProductCard;
