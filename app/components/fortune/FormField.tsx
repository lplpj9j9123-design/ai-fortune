type FormFieldProps = {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
  error?: string;
};

export default function FormField({
  label,
  htmlFor,
  children,
  required,
  error,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="text-sm tracking-widest text-[#6b5520]"
      >
        {label}
        {required && <span className="ml-1 text-[#8b0000]">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs tracking-wide text-[#8b0000]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
