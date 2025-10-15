type FormCardProps = {
  title: string;
  children: React.ReactNode;
};

export default function FormCard({ title, children }: FormCardProps) {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="rounded-2xl border border-border bg-background/80 backdrop-blur p-6 sm:p-8 shadow-sm">
        <h1 className="text-center text-2xl font-semibold mb-4">{title}</h1>
        {children}
      </div>
    </div>
  );
}


