export default function CustomButton({ label, ...props }) {
  return <button {...props}>{label}</button>;
}
