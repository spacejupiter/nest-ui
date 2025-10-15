export default function SocialProof() {
  return (
    <div className="flex items-center gap-4">
      <div className="flex -space-x-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-white flex items-center justify-center text-white font-semibold text-sm"
          >
            {i}
          </div>
        ))}
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-400">
        <span className="font-semibold">Trusted by 1000+</span> teams
      </div>
    </div>
  );
}
