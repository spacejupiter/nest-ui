"use client";

import { useState, useEffect } from "react";

type DemoModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isDeploying, setIsDeploying] = useState(false);

  const demoSteps = [
    {
      title: "Connect Repository",
      description: "Link your GitHub repository to NextDeploy",
      command: "git remote add nextdeploy https://github.com/your-repo.git",
      status: "completed"
    },
    {
      title: "Choose Environment",
      description: "Select AWS as your cloud provider",
      command: "nextdeploy env set AWS_REGION=us-east-1",
      status: "completed"
    },
    {
      title: "Deploy Application",
      description: "Deploy your Next.js app with one command",
      command: "nextdeploy deploy --production",
      status: "in-progress"
    }
  ];

  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0);
      setIsDeploying(false);
    }
  }, [isOpen]);

  const startDemo = () => {
    setIsDeploying(true);
    let step = 0;
    const interval = setInterval(() => {
      setCurrentStep(step);
      step++;
      if (step >= demoSteps.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIsDeploying(false);
        }, 2000);
      }
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            NextDeploy Demo
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Demo Content */}
        <div className="p-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Terminal */}
            <div className="bg-gray-900 rounded-lg p-6 font-mono text-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-400 ml-2">Terminal</span>
              </div>
              
              <div className="space-y-2">
                <div className="text-green-400">$ nextdeploy init</div>
                <div className="text-blue-400">✓ NextDeploy CLI installed</div>
                <div className="text-blue-400">✓ Authentication successful</div>
                <div className="text-gray-400">$ nextdeploy connect github</div>
                <div className="text-blue-400">✓ Repository connected</div>
                
                {currentStep >= 0 && (
                  <>
                    <div className="text-gray-400">$ {demoSteps[0].command}</div>
                    <div className="text-green-400">✓ Repository linked successfully</div>
                  </>
                )}
                
                {currentStep >= 1 && (
                  <>
                    <div className="text-gray-400">$ {demoSteps[1].command}</div>
                    <div className="text-green-400">✓ Environment configured</div>
                  </>
                )}
                
                {currentStep >= 2 && (
                  <>
                    <div className="text-gray-400">$ {demoSteps[2].command}</div>
                    {isDeploying ? (
                      <div className="text-yellow-400">🔄 Deploying to AWS...</div>
                    ) : (
                      <div className="text-green-400">🚀 Deployed successfully!</div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Progress */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Deployment Progress
              </h3>
              
              {demoSteps.map((step, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index < currentStep ? 'bg-green-100 text-green-600' : 
                    index === currentStep ? 'bg-blue-100 text-blue-600' : 
                    'bg-gray-100 text-gray-400'
                  }`}>
                    {index < currentStep ? '✓' : index + 1}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-gray-100">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
              
              <button
                onClick={startDemo}
                disabled={isDeploying}
                className="w-full px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isDeploying ? 'Deploying...' : 'Start Demo'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
