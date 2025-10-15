import TestimonialCard from "./components/TestimonialCard";
import TrustBadge from "./components/TrustBadge";
import CompanyLogo from "./components/CompanyLogo";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "NestDeploy saved me hours of deployment setup. As a solo developer, I can focus on building features instead of wrestling with infrastructure.",
      author: "Sarah Chen",
      role: "Full-Stack Developer",
      company: "TechStart",
      avatar: "👩‍💻",
      rating: 5
    },
    {
      quote: "Our team went from 2-hour deployment cycles to 5-minute deployments. The CI/CD integration is seamless and the monitoring is excellent.",
      author: "Marcus Rodriguez",
      role: "Lead DevOps Engineer", 
      company: "InnovateLab",
      avatar: "👨‍💼",
      rating: 5
    },
    {
      quote: "Perfect for hackathons! We deployed our MVP in under 10 minutes and won first place. The temporary hosting feature was a game-changer.",
      author: "Alex Kim",
      role: "Student Developer",
      company: "MIT Hackathon",
      avatar: "🧑‍🎓",
      rating: 5
    },
    {
      quote: "Our e-commerce site handles Black Friday traffic spikes effortlessly. The auto-scaling and security features give us peace of mind.",
      author: "Jennifer Walsh",
      role: "CTO",
      company: "ShopFast",
      avatar: "👩‍💼",
      rating: 5
    }
  ];

  const companies = [
    { name: "TechCorp", logo: "🏢" },
    { name: "StartupXYZ", logo: "🚀" },
    { name: "DevStudio", logo: "💻" },
    { name: "CloudFirst", logo: "☁️" },
    { name: "CodeCraft", logo: "⚡" },
    { name: "BuildFast", logo: "🔨" }
  ];

  const trustBadges = [
    {
      metric: "1,000+",
      label: "Active Developers",
      icon: "👥",
      color: "from-blue-500 to-cyan-500"
    },
    {
      metric: "99.99%",
      label: "Uptime Guarantee",
      icon: "⚡",
      color: "from-green-500 to-emerald-500"
    },
    {
      metric: "50+",
      label: "Countries Served",
      icon: "🌍",
      color: "from-purple-500 to-pink-500"
    },
    {
      metric: "24/7",
      label: "Support Available",
      icon: "🛟",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Trust Badges */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Trusted by Developers Worldwide
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12">
            Join thousands of developers who have simplified their deployment process with NestDeploy.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
            {trustBadges.map((badge, index) => (
              <TrustBadge
                key={index}
                metric={badge.metric}
                label={badge.label}
                icon={badge.icon}
                gradient={badge.color}
              />
            ))}
          </div>
        </div>

        {/* Company Logos */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              Trusted by teams at leading companies
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60 hover:opacity-80 transition-opacity duration-300">
            {companies.map((company, index) => (
              <CompanyLogo
                key={index}
                name={company.name}
                logo={company.logo}
              />
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              What Our Users Say
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Real stories from developers who've transformed their workflow
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
                role={testimonial.role}
                company={testimonial.company}
                avatar={testimonial.avatar}
                rating={testimonial.rating}
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Transform Your Deployment Process?
            </h3>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Join thousands of developers who've already simplified their workflow. 
              Start deploying in minutes, not hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                <span>Get Started Free</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
                View Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
