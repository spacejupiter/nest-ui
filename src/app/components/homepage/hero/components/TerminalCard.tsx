type TerminalLine = {
  text: string;
  color: string;
};

export default function TerminalCard() {
  const lines: TerminalLine[] = [
    { text: "$ nextdeploy init", color: "text-green-400" },
    { text: "✓ Connected to AWS", color: "text-blue-400" },
    { text: "✓ Environment ready", color: "text-blue-400" },
    { text: "$ nextdeploy deploy", color: "text-yellow-400" },
    { text: "🚀 Deployed in 2m 34s", color: "text-green-400" },
  ];

  return (
    <div className="absolute -bottom-4 -right-4 bg-gray-900 text-white rounded-xl shadow-lg p-4 w-72">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-xs text-gray-400 ml-2">Terminal</span>
        </div>
        <div className="font-mono text-sm">
          {lines.map((line, index) => (
            <div key={index} className={line.color}>
              {line.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
