import UseCaseCard from "./components/UseCaseCard";

export default function UseCases() {
  const useCases = [
    {
      icon: "🧑‍💻",
      title: "Solo Developers",
      description: "Perfect for indie developers and freelancers who need to deploy quickly without complex infrastructure setup. Focus on building amazing products while we handle the deployment complexity.",
      features: ["One-click deployments", "Free tier available", "No DevOps knowledge required", "Perfect for side projects"],
      gradient: "from-blue-500 to-cyan-500",
      bgPattern: "grid"
    },
    {
      icon: "🏢",
      title: "Development Teams",
      description: "Streamline your team's deployment workflow with collaborative features, environment management, and advanced monitoring. Scale your development process efficiently.",
      features: ["Team collaboration", "Environment management", "Advanced monitoring", "CI/CD pipelines"],
      gradient: "from-purple-500 to-pink-500",
      bgPattern: "dots"
    },
    {
      icon: "🧪",
      title: "Hackathons",
      description: "Deploy your hackathon projects in minutes, not hours. Get your MVP live quickly so you can focus on building innovative features and winning competitions.",
      features: ["Instant deployment", "Temporary hosting", "Quick setup", "Demo-ready URLs"],
      gradient: "from-green-500 to-emerald-500",
      bgPattern: "waves"
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Perfect for Every Use Case
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Whether you're building your first app or managing enterprise deployments, 
            NestDeploy adapts to your needs and scales with your ambitions.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {useCases.map((useCase, index) => (
            <UseCaseCard
              key={index}
              icon={useCase.icon}
              title={useCase.title}
              description={useCase.description}
              features={useCase.features}
              gradient={useCase.gradient}
              bgPattern={useCase.bgPattern}
              isReversed={index % 2 === 1}
            />
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-medium">No setup required</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-medium">Deploy in seconds</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-medium">Scale automatically</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
