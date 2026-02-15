import { IoIosCart, IoIosHeart } from 'react-icons/io';
import type { Product } from '../types';
import { formatCurrency } from '../utils';
import { useCartStore } from '../store/cart.store';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore(state => state.addToCart);

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className='group bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 flex flex-col'>
      <div className='relative aspect-square overflow-hidden bg-slate-50 dark:bg-slate-900'>
        <img
          className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500'
          data-alt={product.alt}
          src={product.image}
        />
        {product.badge && (
          <div className='absolute top-3 left-3 flex flex-col gap-2'>
            <span
              className={`${product.badgeColor} text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide`}
            >
              {product.badge}
            </span>
          </div>
        )}
        <button className='absolute top-3 right-3 p-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer'>
          <IoIosHeart className='text-sm text-slate-600 dark:text-slate-300' />
        </button>
      </div>
      <div className='p-5 flex flex-col flex-1'>
        <div className='flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase mb-1'>
          <product.icon className='text-xs ' />
          {/* <DynamicIcon name={product.iconName} /> */}
          {product.iconLabel}
        </div>
        <h3 className='text-lg font-semibold text-slate-900 dark:text-white mb-2 line-clamp-1'>
          {product.name}
        </h3>
        <p className='text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2'>
          {product.description}
        </p>
        <div className='mt-auto flex items-center justify-between'>
          <span className='text-xl font-bold text-slate-900 dark:text-white'>
            {formatCurrency(product.price)}
          </span>
          <button
            onClick={handleAddToCart}
            className='bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer'
          >
            <IoIosCart className='text-sm' />
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
}
