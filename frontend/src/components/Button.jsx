export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const classes = {
    primary: 'primary-btn',
    secondary: 'secondary-btn',
    danger: 'danger-btn'
  };
  return (
    <button className={`${classes[variant]} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}
