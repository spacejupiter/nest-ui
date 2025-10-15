type TextInputProps = {
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  leftAdornment?: React.ReactNode;
};

export default function TextInput({ type = "text", placeholder, value, onChange, leftAdornment }: TextInputProps) {
  return (
    <label className="block">
      <span className="sr-only">{placeholder}</span>
      <div className="h-12 rounded-xl border border-border bg-background/60 flex items-center gap-3 px-4">
        {leftAdornment ? <span className="text-foreground/50">{leftAdornment}</span> : null}
        <input
          type={type}
          required
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm"
        />
      </div>
    </label>
  );
}


