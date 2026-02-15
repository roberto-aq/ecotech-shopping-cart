import CartItem from './CartItem';
import { formatCurrency } from '../utils';
import { IoIosCart, IoMdClose, IoMdLock } from 'react-icons/io';
import {
  selectTotalItems,
  selectTotalPrice,
  useCartStore,
} from '../store/cart.store';

export default function CartDrawer() {
  const cart = useCartStore(state => state.cart);
  const isOpen = useCartStore(state => state.isOpen);
  const closeCart = useCartStore(state => state.closeCart);
  const totalItems = useCartStore(selectTotalItems);
  const totalPrice = useCartStore(selectTotalPrice);
  const clearCart = useCartStore(state => state.clearCart);

  if (!isOpen) return null;

  return (
    <>
      <div
        className='fixed inset-0 bg-slate-900/60 backdrop-blur-[2px] z-20'
        aria-label='Cerrar Carrito'
        onClick={closeCart}
      ></div>
      {/* <!-- Sidebar Cart Drawer --> */}
      <div className='fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-slate-900 shadow-2xl z-50 flex flex-col '>
        {/* <!-- Drawer Header --> */}
        <div className='p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between'>
          <div>
            <h2 className='text-xl font-bold flex items-center gap-2'>
              <IoIosCart className='text-primary text-2xl' />
              Tu Carrito
            </h2>
            <p className='text-xs text-slate-500 mt-0.5'>
              {totalItems} artículos añadidos
            </p>
          </div>
          <button
            className='p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-slate-600 cursor-pointer'
            aria-label='Cerrar Carrito'
            onClick={closeCart}
          >
            <IoMdClose className='text-2xl' />
          </button>
        </div>

        {/* <!-- Cart Items Container (Scrollable) --> */}
        <div className='flex-1 overflow-y-auto p-6 space-y-6'>
          {cart.length === 0 ? (
            <div className='text-center py-8'>
              <p className='text-gray-500 text-lg'>
                Tu carrito está vacío
              </p>
              <p className='text-gray-400 text-sm mt-2'>
                Agrega productos para comenzar a comprar
              </p>
            </div>
          ) : (
            cart.map(item => <CartItem key={item.id} item={item} />)
          )}
        </div>
        {/* <!-- Drawer Footer (Sticky) --> */}
        <div className='p-6 bg-slate-50 dark:bg-slate-800/50 dark:border-slate-800 space-y-5'>
          <div className='flex justify-between text-lg font-bold text-slate-800 dark:text-white  dark:border-slate-700'>
            <span>Total</span>
            <span>{formatCurrency(totalPrice)}</span>
          </div>
          <button className='w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2 cursor-pointer'>
            <IoMdLock className='text-lg' />
            Ir a Checkout
          </button>
          {cart.length > 0 && (
            <button
              className='w-full bg-slate-800 hover:bg-slate-950 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-slate-800/25 transition-all flex items-center justify-center gap-2 cursor-pointer'
              onClick={clearCart}
            >
              Vaciar carrito
            </button>
          )}
        </div>
      </div>
    </>
  );
}
