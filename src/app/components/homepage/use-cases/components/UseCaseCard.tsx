type UseCaseCardProps = {
  icon: string;
  title: string;
  description: string;
  features: string[];
  gradient: string;
  bgPattern: "grid" | "dots" | "waves" | "hexagon";
  isReversed: boolean;
};

export default function UseCaseCard({ 
  icon, 
  title, 
  description, 
  features, 
  gradient, 
  bgPattern,
  isReversed 
}: UseCaseCardProps) {
  const getBackgroundPattern = () => {
    switch (bgPattern) {
      case "grid":
        return (
          <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10"></div>
        );
      case "dots":
        return (
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
              backgroundSize: '20px 20px'
            }}
          />
        );
      case "waves":
        return (
          <div className="absolute inset-0 overflow-hidden">
            <svg className="absolute bottom-0 left-0 w-full h-24 opacity-10" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="currentColor"/>
            </svg>
          </div>
        );
      case "hexagon":
        return (
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '60px 60px'
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={`group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${
      isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
    } flex flex-col lg:flex lg:min-h-[400px]`}>
      {/* Background Pattern */}
      {getBackgroundPattern()}
      
      {/* Content */}
      <div className="relative z-10 p-8 lg:p-12 flex-1 flex flex-col justify-center">
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-16 h-16 bg-gradient-to-r ${gradient} rounded-xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
            {icon}
          </div>
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100">
            {title}
          </h3>
        </div>
        
        <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6">
          {description}
        </p>
        
        <div className="space-y-3">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex-shrink-0"></div>
              <span className="text-gray-700 dark:text-gray-300 font-medium">{feature}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Visual Section */}
      <div className={`relative lg:w-1/2 bg-gradient-to-br ${gradient} p-8 lg:p-12 flex items-center justify-center`}>
        <div className="text-center">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-4xl mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-white/30 rounded-full w-32 mx-auto"></div>
            <div className="h-3 bg-white/20 rounded-full w-24 mx-auto"></div>
            <div className="h-3 bg-white/25 rounded-full w-28 mx-auto"></div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-4 right-4 w-8 h-8 bg-white/10 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
        <div className="absolute bottom-6 left-6 w-6 h-6 bg-white/15 rounded-full group-hover:scale-110 transition-transform duration-300"></div>
        <div className="absolute top-1/2 left-4 w-4 h-4 bg-white/20 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
      </div>
      
      {/* Hover Effect Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
    </div>
  );
}
