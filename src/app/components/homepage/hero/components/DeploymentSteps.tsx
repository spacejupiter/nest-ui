type Step = {
  id: string;
  text: string;
  status: "completed" | "in-progress" | "pending";
};

export default function DeploymentSteps() {
  const steps: Step[] = [
    { id: "1", text: "Code pushed to GitHub", status: "completed" },
    { id: "2", text: "Tests passed", status: "completed" },
    { id: "3", text: "Deployed to AWS", status: "completed" },
    { id: "4", text: "Health check running...", status: "in-progress" },
  ];

  const statusIcons = {
    completed: <span className="text-green-500">✓</span>,
    "in-progress": <span className="text-blue-500">🔄</span>,
    pending: <span className="text-gray-400">○</span>,
  } as const;

  const getStatusIcon = (status: Step["status"]) => statusIcons[status];

  return (
    <div className="space-y-2">
      {steps.map((step) => (
        <div key={step.id} className="flex items-center gap-2 text-sm">
          {getStatusIcon(step.status)}
          <span className="text-gray-700 dark:text-gray-300">{step.text}</span>
        </div>
      ))}
    </div>
  );
}
