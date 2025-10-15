import StepCard from "./components/StepCard";
import GitHubDeployButton from "./components/GitHubDeployButton";

export default function HowItWorks() {
  const steps = [
    {
      step: 1,
      title: "Connect your repo",
      description: "Link your GitHub, GitLab, or Bitbucket repository to NextDeploy with a single click.",
      icon: "🔗"
    },
    {
      step: 2,
      title: "Choose environment",
      description: "Select your preferred cloud provider (AWS, GCP, Azure) and configure your deployment environment.",
      icon: "☁️"
    },
    {
      step: 3,
      title: "Click deploy",
      description: "Deploy your application with one click. NextDeploy handles the rest automatically.",
      icon: "🚀"
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Deploy your applications in three simple steps. No complex configuration required.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step) => (
            <StepCard
              key={step.step}
              step={step.step}
              title={step.title}
              description={step.description}
              icon={step.icon}
            />
          ))}
        </div>

        {/* GitHub Deploy Button */}
        <div className="text-center">
          <GitHubDeployButton />
        </div>
      </div>
    </section>
  );
}
