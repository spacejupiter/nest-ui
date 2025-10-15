import AppStatus from "./AppStatus";
import CloudProviderBadges from "./CloudProviderBadges";
import DeploymentSteps from "./DeploymentSteps";
import DeployProgress from "./DeployProgress";
import TerminalCard from "./TerminalCard";

export default function AppDemoCard() {
  return (
    <div className="relative">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-80 transform rotate-2 hover:rotate-0 transition-transform duration-300">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <div className="space-y-4">
          <AppStatus 
            appName="my-nextjs-app" 
            environment="Production" 
            provider="AWS" 
            status="Live" 
          />
          
          <CloudProviderBadges />
          <DeploymentSteps />
          
          <DeployProgress 
            label="Deploy Time" 
            value="2m 34s" 
            progress={85} 
          />
          
          <div className="flex justify-center pt-2">
            <button className="px-4 py-2 bg-purple-600 text-white text-sm font-semibold rounded-lg hover:bg-purple-700 transition-colors">
              Deploy Now
            </button>
          </div>
        </div>
      </div>
      
      <TerminalCard />
    </div>
  );
}
