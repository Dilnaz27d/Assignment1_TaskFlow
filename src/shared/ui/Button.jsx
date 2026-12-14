// Reusable button. variant: "primary" | "secondary" | "danger" | "ghost".
export function Button({ variant = 'primary', type = 'button', className = '', ...props }) {
  return <button type={type} className={`btn btn--${variant} ${className}`} {...props} />;
}
