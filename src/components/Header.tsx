import { BiLeaf, BiSearch } from 'react-icons/bi';
import { IoIosCart } from 'react-icons/io';
import { IoPersonOutline } from 'react-icons/io5';
import { selectTotalItems, useCartStore } from '../store/cart.store';

export const Header = () => {
  const openCart = useCartStore(state => state.openCart);
  const totalItems = useCartStore(selectTotalItems);

  return (
    <header className='sticky top-0 z-40 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-20'>
          <div className='shrink-0 flex items-center gap-2'>
            <div className='bg-primary p-2 rounded-lg'>
              <BiLeaf size={24} color='white' />
            </div>
            <span className='text-xl font-bold tracking-tight text-slate-900 dark:text-white'>
              EcoTech <span className='text-primary'>Hub</span>
            </span>
          </div>
          <div className='hidden md:flex flex-1 max-w-lg mx-8'>
            <div className='relative w-full'>
              <input
                className='w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-primary/50 text-sm transition-all'
                placeholder='Buscar tecnología sostenible...'
                type='text'
              />
              <BiSearch className='absolute left-3 top-2.5 text-slate-400 text-xl' />
            </div>
          </div>
          <div className='flex items-center gap-6'>
            <nav className='hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400'>
              <a
                className='hover:text-primary transition-colors'
                href='#'
              >
                Tienda
              </a>
              <a
                className='hover:text-primary transition-colors'
                href='#'
              >
                Nuestra Misión
              </a>
              <a
                className='hover:text-primary transition-colors'
                href='#'
              >
                Sostenibilidad
              </a>
            </nav>
            <div className='flex items-center gap-4 border-l border-slate-200 dark:border-slate-800 pl-6'>
              <button
                className='relative p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all cursor-pointer'
                onClick={openCart}
              >
                <IoIosCart className='text-xl' />
                <span className='absolute -top-1 -right-1.5 size-5 bg-primary text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white dark:border-background-dark'>
                  {totalItems}
                </span>
              </button>
              <button className='p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all'>
                <IoPersonOutline className='text-xl' />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
