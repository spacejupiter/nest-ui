export default function DeploymentStatusBadge() {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-green-200 rounded-full bg-green-50 shadow-sm">
      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
      <span className="text-xs font-semibold text-green-700">LIVE DEPLOYMENT</span>
      <span className="text-xs text-gray-600">2m 34s ago</span>
    </div>
  );
}
