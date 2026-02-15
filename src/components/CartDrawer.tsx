import CartItem from './CartItem';
import { formatCurrency } from '../utils';
import { IoIosCart, IoMdClose, IoMdLock } from 'react-icons/io';

const cart = [
  {
    id: 1,
    name: 'Funda Biodegradable para iPhone',
    price: 35.0,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCdwFEXk7t38Je2MB3WqEh3uNkX40WrnG6ro9j89-CgRvx9rWMg9CUF3BF7dcoEYGD5xMTC_VyJNjCGL_xL-MMbB2WBo2gggLCZoUwBok_Q2tzh12gewKAk8iOcjhucu2TZzfWSd7YH90P4IEX7BLr3f4341AdUj5rcZhEvPYPTqhI1IlFs-X7hKBr9E-jgbJSPAaTrRuuIGUzbrKnvye60OB4qba086ylO_EBBCcMa7C2WFqcbDM_u6x76CUY8E1l1N_cGKdLHasPA',
    alt: 'Funda de teléfono biodegradable sostenible moderna en color natural',
    description:
      'Protección duradera hecha de polímeros a base de plantas y fibras de lino natural.',
    iconLabel: '100% Biodegradable',
    badge: 'Elección Ecológica',
    badgeColor: 'bg-emerald-500',
  },
];

export default function CartDrawer() {
  return (
    <>
      <div
        className='fixed inset-0 bg-slate-900/60 backdrop-blur-[2px] z-20'
        aria-label='Cerrar Carrito'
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
              {2} artículos añadidos
            </p>
          </div>
          <button
            className='p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-slate-600 cursor-pointer'
            aria-label='Cerrar Carrito'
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
            <span>{formatCurrency(500)}</span>
          </div>
          <button className='w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2 cursor-pointer'>
            <IoMdLock className='text-lg' />
            Ir a Checkout
          </button>
          {cart.length > 0 && (
            <button className='w-full bg-slate-800 hover:bg-slate-950 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-slate-800/25 transition-all flex items-center justify-center gap-2 cursor-pointer'>
              Vaciar carrito
            </button>
          )}
        </div>
      </div>
    </>
  );
}

//  <>
//       {/* Overlay */}
//       <div
//         className='fixed inset-0 bg-black/50 z-40 transition-all duration-300'
//         onClick={closeCart}
//         aria-label='Cerrar carrito'
//       />

//       {/* Drawer */}
//       <div className='fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col animate-slide-in'>
//         {/* Header */}
//         <div className='p-4 border-b flex justify-between items-center'>
//           <h2 className='text-xl font-bold'>Carrito de Compras</h2>
//           <button
//             onClick={closeCart}
//             className='text-2xl hover:text-gray-600 transition-colors'
//             aria-label='Cerrar'
//           >
//             ✕
//           </button>
//         </div>

//         {/* Items */}
//         <div className='flex-1 overflow-y-auto p-4'>
//           {cart.length === 0 ? (
//             <div className='text-center py-8'>
//               <p className='text-gray-500 text-lg'>
//                 Tu carrito está vacío
//               </p>
//               <p className='text-gray-400 text-sm mt-2'>
//                 Agrega productos para comenzar a comprar
//               </p>
//             </div>
//           ) : (
//             <>
//               {cart.map(item => (
//                 <CartItem key={item.id} item={item} />
//               ))}
//             </>
//           )}
//         </div>

//         {/* Footer */}
//         {cart.length > 0 && (
//           <div className='p-4 border-t bg-gray-50'>
//             <div className='flex justify-between mb-4'>
//               <span className='text-lg font-semibold'>Total:</span>
//               <span className='text-2xl font-bold text-blue-600'>
//                 ${totalPrice.toFixed(2)}
//               </span>
//             </div>
//             <button className='w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-2'>
//               Proceder al Pago
//             </button>
//             <button
//               onClick={clearCart}
//               className='w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors'
//             >
//               Vaciar Carrito
//             </button>
//           </div>
//         )}
//       </div>
//     </>
