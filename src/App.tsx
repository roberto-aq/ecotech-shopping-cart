import CartDrawer from './components/CartDrawer';
import ProductCard from './components/ProductCard';
import { products } from './data';
import { Header } from './components/Header';
import { BiChevronRight } from 'react-icons/bi';
import { Pagination } from './components/Pagination';
import { Footer } from './components/Footer';
import { SidebarFilters } from './components/SidebarFilters';

function App() {
  return (
    <div className='bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 font-display transition-colors duration-300'>
      {/* Header */}
      <Header />

      {/* Products Grid */}
      <main className='container'>
        {/* Breadcrumbs & Sort */}
        <div className='flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8'>
          <nav className='flex items-center gap-2 text-sm text-slate-500'>
            <a className='hover:text-primary' href='#'>
              Inicio
            </a>
            <BiChevronRight className='text-sm' />
            <span className='text-slate-900 dark:text-white font-medium'>
              Accesorios Tecnológicos
            </span>
          </nav>
          <div className='flex items-center gap-4'>
            <span className='text-sm text-slate-500'>
              Mostrando 1-12 de 48 productos
            </span>
            <select className='bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-sm rounded-lg py-1.5 pl-3 pr-8 focus:ring-primary focus:border-primary'>
              <option>Ordenar por: Más recientes</option>
              <option>Precio: Menor a Mayor</option>
              <option>Precio: Mayor a Menor</option>
              <option>Calificación de Sostenibilidad</option>
            </select>
          </div>
        </div>

        <div className='flex gap-8'>
          {/* <!-- Sidebar Filters --> */}
          <SidebarFilters />
          {/* <!-- Product Grid --> */}
          <div className='flex-1'>
            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'>
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {/* <!-- Pagination --> */}
            <Pagination />
          </div>
        </div>
      </main>

      <Footer />

      {/* Cart Drawer */}
      <CartDrawer />
    </div>
  );
}

export default App;
