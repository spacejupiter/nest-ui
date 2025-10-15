type OAuthButtonProps = {
  provider: "google" | "github";
  label: string;
  onClick?: () => void;
};

export default function OAuthButton({ provider, label, onClick }: OAuthButtonProps) {
  const icon = provider === "google" ? (
    <span className="text-[#4285F4]">G</span>
  ) : (
    <span className="text-[#181717] dark:text-white"></span>
  );

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full h-12 rounded-xl border border-border bg-background/60 hover:bg-background transition-colors flex items-center justify-center gap-3"
    >
      <span className="text-lg" aria-hidden>{icon}</span>
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}


