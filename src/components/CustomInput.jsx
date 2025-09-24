export default function CustomInput({
  id,
  label,
  error,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  ...props
}) {
  return (
    <label className={containerStyle}>
      <input className={`${inputStyle}`} id={id} {...props} />
      {label && <span className={labelStyle}>{label}</span>}
      <p className={errorStyle}>{error}</p>
    </label>
  );
}
