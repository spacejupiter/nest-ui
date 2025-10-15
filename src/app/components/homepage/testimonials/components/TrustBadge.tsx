type TrustBadgeProps = {
  metric: string;
  label: string;
  icon: string;
  gradient: string;
};

export default function TrustBadge({ metric, label, icon, gradient }: TrustBadgeProps) {
  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 text-center hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 hover:-translate-y-1">
      {/* Background Gradient */}
      <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
      
      {/* Content */}
      <div className="relative z-10">
        <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <div className={`text-3xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent mb-2`}>
          {metric}
        </div>
        <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {label}
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-2 right-2 w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-60 group-hover:scale-150 transition-transform duration-300"></div>
      <div className="absolute bottom-2 left-2 w-1 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-40 group-hover:scale-125 transition-transform duration-300"></div>
    </div>
  );
}
