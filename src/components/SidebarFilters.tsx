import { MdVerified } from 'react-icons/md';

export const SidebarFilters = () => {
  return (
    <aside className='hidden lg:block w-64 shrink-0 space-y-8'>
      <div>
        <h3 className='text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-4'>
          Categorías
        </h3>
        <div className='space-y-2'>
          <label className='flex items-center gap-3 group cursor-pointer'>
            <input
              className='rounded border-slate-300 text-primary focus:ring-primary'
              type='checkbox'
              defaultChecked
            />
            <span className='text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors'>
              Todos los Productos
            </span>
          </label>
          <label className='flex items-center gap-3 group cursor-pointer'>
            <input
              className='rounded border-slate-300 text-primary focus:ring-primary'
              type='checkbox'
            />
            <span className='text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors'>
              Fundas para Celular
            </span>
          </label>
          <label className='flex items-center gap-3 group cursor-pointer'>
            <input
              className='rounded border-slate-300 text-primary focus:ring-primary'
              type='checkbox'
            />
            <span className='text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors'>
              Teclados
            </span>
          </label>
          <label className='flex items-center gap-3 group cursor-pointer'>
            <input
              className='rounded border-slate-300 text-primary focus:ring-primary'
              type='checkbox'
            />
            <span className='text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors'>
              Cargadores
            </span>
          </label>
        </div>
      </div>
      <div>
        <h3 className='text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-4'>
          Materiales
        </h3>
        <div className='space-y-2'>
          <label className='flex items-center gap-3 group cursor-pointer'>
            <input
              className='rounded border-slate-300 text-primary focus:ring-primary'
              type='checkbox'
            />
            <span className='text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors'>
              Bambú
            </span>
          </label>
          <label className='flex items-center gap-3 group cursor-pointer'>
            <input
              className='rounded border-slate-300 text-primary focus:ring-primary'
              type='checkbox'
            />
            <span className='text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors'>
              Plástico Reciclado
            </span>
          </label>
          <label className='flex items-center gap-3 group cursor-pointer'>
            <input
              className='rounded border-slate-300 text-primary focus:ring-primary'
              type='checkbox'
            />
            <span className='text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors'>
              Corcho
            </span>
          </label>
        </div>
      </div>
      <div className='pt-6 border-t border-slate-200 dark:border-slate-800'>
        <div className='bg-primary/10 dark:bg-primary/20 p-4 rounded-xl border border-primary/20'>
          <div className='flex items-center gap-2 text-primary mb-2'>
            <MdVerified />

            <span className='text-xs font-bold uppercase'>
              Certificado Ecológico
            </span>
          </div>
          <p className='text-xs text-slate-600 dark:text-slate-300 leading-relaxed'>
            Todos los productos en esta categoría cumplen con nuestra
            garantía de envío 100% libre de plástico.
          </p>
        </div>
      </div>
    </aside>
  );
};
