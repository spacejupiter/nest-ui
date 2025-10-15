import FeatureCard from "./components/FeatureCard";

export default function Features() {
  const features = [
    {
      icon: "🔒",
      title: "Zero-config SSL",
      description: "Automatic SSL certificates for all your domains. No configuration needed, just deploy and go live with HTTPS."
    },
    {
      icon: "⚡",
      title: "Fast global CDN",
      description: "Lightning-fast content delivery across 200+ locations worldwide. Your users get the best performance everywhere."
    },
    {
      icon: "🧠",
      title: "Smart build detection",
      description: "Automatically detects your framework and optimizes build settings. Works with Next.js, React, Vue, and more."
    },
    {
      icon: "📦",
      title: "Environment variables",
      description: "Secure environment variable management with encryption at rest. Easy to configure and update from the dashboard."
    },
    {
      icon: "🔁",
      title: "Auto rollback on failure",
      description: "Automatic rollback to the last working version if deployment fails. Zero downtime, maximum reliability."
    },
    {
      icon: "📊",
      title: "Real-time logs and metrics",
      description: "Monitor your deployments with real-time logs, performance metrics, and detailed analytics in one dashboard."
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Everything you need to deploy, scale, and monitor your applications with confidence.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
