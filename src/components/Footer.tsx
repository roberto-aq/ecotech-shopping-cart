export const Footer = () => {
  return (
    <footer className='bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16'>
          <div className='space-y-4'>
            <div className='flex items-center gap-2'>
              <div className='bg-primary p-1.5 rounded-lg'>
                <span className='material-icons-outlined text-white text-sm'>
                  eco
                </span>
              </div>
              <span className='text-lg font-bold tracking-tight text-slate-900 dark:text-white'>
                EcoTech <span className='text-primary'>Hub</span>
              </span>
            </div>
            <p className='text-sm text-slate-500 dark:text-slate-400 leading-relaxed'>
              Liderando la transición hacia un futuro digital
              sostenible con accesorios tecnológicos ecológicos de
              alta calidad.
            </p>
            <div className='flex items-center gap-4'>
              <a
                className='text-slate-400 hover:text-primary transition-colors'
                href='#'
              >
                <span className='material-icons-outlined'>
                  facebook
                </span>
              </a>
              <a
                className='text-slate-400 hover:text-primary transition-colors'
                href='#'
              >
                <span className='material-icons-outlined'>
                  camera_alt
                </span>
              </a>
              <a
                className='text-slate-400 hover:text-primary transition-colors'
                href='#'
              >
                <span className='material-icons-outlined'>
                  alternate_email
                </span>
              </a>
            </div>
          </div>
          <div>
            <h4 className='text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6'>
              Tienda
            </h4>
            <ul className='space-y-4 text-sm text-slate-500 dark:text-slate-400'>
              <li>
                <a
                  className='hover:text-primary transition-colors'
                  href='#'
                >
                  Todos los productos
                </a>
              </li>
              <li>
                <a
                  className='hover:text-primary transition-colors'
                  href='#'
                >
                  Fundas para celular
                </a>
              </li>
              <li>
                <a
                  className='hover:text-primary transition-colors'
                  href='#'
                >
                  Teclados y Ratones
                </a>
              </li>
              <li>
                <a
                  className='hover:text-primary transition-colors'
                  href='#'
                >
                  Energía y Cables
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className='text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6'>
              Soporte
            </h4>
            <ul className='space-y-4 text-sm text-slate-500 dark:text-slate-400'>
              <li>
                <a
                  className='hover:text-primary transition-colors'
                  href='#'
                >
                  Información de envío
                </a>
              </li>
              <li>
                <a
                  className='hover:text-primary transition-colors'
                  href='#'
                >
                  Reporte de Sostenibilidad
                </a>
              </li>
              <li>
                <a
                  className='hover:text-primary transition-colors'
                  href='#'
                >
                  Devoluciones y Cambios
                </a>
              </li>
              <li>
                <a
                  className='hover:text-primary transition-colors'
                  href='#'
                >
                  Contáctanos
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className='text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6'>
              Únete a la Misión
            </h4>
            <p className='text-sm text-slate-500 dark:text-slate-400 mb-4 leading-relaxed'>
              Obtén un 10% de descuento en tu primer pedido y mantente
              actualizado sobre nuestras eco-iniciativas.
            </p>
            <div className='flex gap-2'>
              <input
                className='flex-1 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary focus:border-primary'
                placeholder='Correo electrónico'
                type='email'
              />
              <button className='bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors'>
                Unirse
              </button>
            </div>
          </div>
        </div>
        <div className='border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4'>
          <p className='text-xs text-slate-400'>
            © 2024 EcoTech Hub. Todos los derechos reservados.
          </p>
          <div className='flex gap-6'>
            <a
              className='text-xs text-slate-400 hover:text-primary'
              href='#'
            >
              Política de Privacidad
            </a>
            <a
              className='text-xs text-slate-400 hover:text-primary'
              href='#'
            >
              Términos de Servicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
