type SubmitButtonProps = {
  children: React.ReactNode;
};

export default function SubmitButton({ children }: SubmitButtonProps) {
  return (
    <button type="submit" className="w-full h-11 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90">
      {children}
    </button>
  );
}


