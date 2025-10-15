import IntegrationCard from "./components/IntegrationCard";

export default function Integrations() {
  const integrations = [
    {
      category: "Version Control",
      items: [
        {
          name: "GitHub",
          logo: "🐙",
          description: "Connect your GitHub repositories for seamless deployments",
          status: "popular"
        },
        {
          name: "GitLab",
          logo: "🦊",
          description: "Full GitLab CI/CD integration with advanced features",
          status: "available"
        },
        {
          name: "Bitbucket",
          logo: "🪣",
          description: "Atlassian Bitbucket integration for enterprise teams",
          status: "available"
        }
      ]
    },
    {
      category: "Deployment Platforms",
      items: [
        {
          name: "Vercel",
          logo: "▲",
          description: "Deploy Next.js apps to Vercel with zero configuration",
          status: "popular"
        },
        {
          name: "Netlify",
          logo: "🌐",
          description: "Static site deployment with edge functions support",
          status: "popular"
        },
        {
          name: "AWS",
          logo: "☁️",
          description: "Full AWS deployment with EC2, Lambda, and S3",
          status: "enterprise"
        }
      ]
    },
    {
      category: "Databases",
      items: [
        {
          name: "Supabase",
          logo: "🚀",
          description: "PostgreSQL database with real-time subscriptions",
          status: "popular"
        },
        {
          name: "MongoDB",
          logo: "🍃",
          description: "NoSQL database with Atlas cloud integration",
          status: "available"
        },
        {
          name: "PlanetScale",
          logo: "🪐",
          description: "MySQL-compatible serverless database platform",
          status: "available"
        }
      ]
    },
    {
      category: "Cloud Providers",
      items: [
        {
          name: "Google Cloud",
          logo: "🌩️",
          description: "Deploy to Google Cloud Platform services",
          status: "available"
        },
        {
          name: "Azure",
          logo: "🔷",
          description: "Microsoft Azure cloud deployment solutions",
          status: "available"
        },
        {
          name: "DigitalOcean",
          logo: "🌊",
          description: "Simple cloud infrastructure and droplets",
          status: "available"
        }
      ]
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Powerful Integrations
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Connect with your favorite tools and platforms. Deploy anywhere with seamless integrations.
          </p>
        </div>

        <div className="space-y-16">
          {integrations.map((category, categoryIndex) => (
            <div key={categoryIndex} className="max-w-6xl mx-auto">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-8 text-center">
                {category.category}
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {category.items.map((integration, index) => (
                  <IntegrationCard
                    key={index}
                    name={integration.name}
                    logo={integration.logo}
                    description={integration.description}
                    status={integration.status}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105">
            <span>View All Integrations</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
