type CompanyLogoProps = {
  name: string;
  logo: string;
};

export default function CompanyLogo({ name, logo }: CompanyLogoProps) {
  return (
    <div className="group flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-300">
      <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
        {logo}
      </div>
      <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors duration-300">
        {name}
      </span>
    </div>
  );
}
