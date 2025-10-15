export const Nav = () => (
  <nav className="hidden md:flex items-center gap-8 text-sm text-gray-700 dark:text-gray-300">
    <a href="#" className="hover:text-gray-900 dark:hover:text-gray-100 flex items-center gap-2 transition-colors">
      <span className="inline-block h-5 w-5 rounded-sm border border-gray-300 dark:border-gray-600" />
      Blog
    </a>
    <a href="#" className="hover:text-gray-900 dark:hover:text-gray-100 flex items-center gap-2 transition-colors">
      <span className="inline-block h-5 w-5 rounded-sm border border-gray-300 dark:border-gray-600" />
      Resources
    </a>
    <div className="relative group">
      <button className="hover:text-gray-900 dark:hover:text-gray-100 flex items-center gap-2 transition-colors">
        <span className="inline-block h-5 w-5 rounded-full border border-gray-300 dark:border-gray-600" />
        Tools
        <svg className="h-4 w-4 opacity-70" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.25 8.29a.75.75 0 01-.02-1.08z" />
        </svg>
      </button>
    </div>
  </nav>
);

export default Nav;

