
export function FormButton({
  type = 'submit',
  children,
  className = 'btn btn-primary w-100',
  disabled = false,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={className} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}