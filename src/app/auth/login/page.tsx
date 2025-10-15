import LoginForm from "@/app/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute left-[-10%] right-[-10%] top-1/2 h-[2px] bg-primary/40 blur-[2px]" />
        <div className="absolute left-[-10%] right-[-10%] top-[60%] h-[2px] bg-primary/30 blur-[2px]" />
      </div>

      <LoginForm />
    </div>
  );
}


