type AppStatusProps = {
  appName: string;
  environment: string;
  provider: string;
  status: "Live" | "Deploying" | "Error";
};

export default function AppStatus({ appName, environment, provider, status }: AppStatusProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Live":
        return "bg-green-100 text-green-800";
      case "Deploying":
        return "bg-blue-100 text-blue-800";
      case "Error":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
        <span className="text-blue-600">⚡</span>
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100">{'NestDeploy'}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">{environment} • {provider}</p>
      </div>
      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(status)}`}>
        {status}
      </span>
    </div>
  );
}
