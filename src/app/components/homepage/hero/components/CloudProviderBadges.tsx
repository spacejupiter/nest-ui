export default function CloudProviderBadges() {
  const providers = [
    { name: "AWS", color: "orange" },
    { name: "GCP", color: "blue" },
    { name: "Azure", color: "cyan" },
  ];

  return (
    <div className="space-y-2">
      <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Cloud Providers</div>
      <div className="flex gap-2">
        {providers.map((provider) => (
          <span
            key={provider.name}
            className={`px-2 py-1 bg-${provider.color}-100 text-${provider.color}-700 text-xs rounded`}
          >
            {provider.name}
          </span>
        ))}
      </div>
    </div>
  );
}
