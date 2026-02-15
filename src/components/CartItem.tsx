import { FaRegTrashAlt } from 'react-icons/fa';
import type { CartItem as CartItemType } from '../types';
import { PiMinus, PiPlus } from 'react-icons/pi';
import { formatCurrency } from '../utils';
import { useCartStore } from '../store/cart.store';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const removeFromCart = useCartStore(state => state.removeFromCart);

  return (
    <div className='flex gap-4'>
      <div className='size-24 shrink-0 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-100 dark:border-slate-800'>
        <img
          className='w-full h-full object-cover'
          data-alt={item.name}
          src={item.image}
        />
      </div>
      <div className='flex-1 flex flex-col'>
        <div className='flex justify-between items-start'>
          <h3 className='font-semibold text-sm text-slate-800 dark:text-slate-100'>
            {item.name}
          </h3>
          <span className='font-bold text-sm'>
            {formatCurrency(item.price)}
          </span>
        </div>
        <p className='text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 mr-10'>
          {item.description}
        </p>
        <div className='mt-auto flex items-center justify-between'>
          <div className='flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden h-8'>
            <button
              className='px-2 hover:bg-slate-50 h-full dark:hover:bg-slate-800 text-slate-400 transition-colors cursor-pointer'
              onClick={() =>
                updateQuantity(item.id, item.quantity - 1)
              }
            >
              <PiMinus className='text-xs' />
            </button>
            <span className='px-3 text-xs font-medium border-x border-slate-200 dark:border-slate-700'>
              {item.quantity}
            </span>
            <button
              className='px-2 hover:bg-slate-50 h-full dark:hover:bg-slate-800 text-primary transition-colors cursor-pointer'
              onClick={() =>
                updateQuantity(item.id, item.quantity + 1)
              }
            >
              <PiPlus className='text-xs' />
            </button>
          </div>
          <button
            className='text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1 cursor-pointer'
            onClick={() => removeFromCart(item.id)}
          >
            <FaRegTrashAlt />
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
