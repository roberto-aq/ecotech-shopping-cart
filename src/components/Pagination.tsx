import { CgChevronLeft, CgChevronRight } from 'react-icons/cg';

export const Pagination = () => {
  return (
    <div className='mt-12 flex justify-center'>
      <nav className='flex items-center gap-1'>
        <button className='size-10 cursor-pointer flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors'>
          <CgChevronLeft />
        </button>
        <button className='size-10 cursor-pointer flex items-center justify-center rounded-lg bg-primary text-white font-medium'>
          1
        </button>
        <button className='size-10 cursor-pointer flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors'>
          2
        </button>
        <button className='size-10 cursor-pointer flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors'>
          3
        </button>
        <span className='px-2 text-slate-400'>...</span>
        <button className='size-10 cursor-pointer flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors'>
          8
        </button>
        <button className='size-10 cursor-pointer flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors'>
          <CgChevronRight />
        </button>
      </nav>
    </div>
  );
};
