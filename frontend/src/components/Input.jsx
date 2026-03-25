export default function Input({ label, as = 'input', error, ...props }) {
  const Tag = as;
  const className = as === 'textarea' ? 'textarea-field' : as === 'select' ? 'select-field' : 'input-field';
  return (
    <div className="input-group">
      <label className="input-label">{label}</label>
      <Tag className={className} {...props} />
      {error ? <span className="error-text">{error}</span> : null}
    </div>
  );
}
