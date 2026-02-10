export default function GlassInput({
  value,
  onChange,
  placeholder,
  type = "text"
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="
        w-full px-4 py-3 rounded-xl
        bg-white/5 backdrop-blur
        border border-white/10
        text-white placeholder-slate-400
        focus:outline-none focus:ring-2
        focus:ring-indigo-500
        hover:border-indigo-400/40
        transition
      "
    />
  );
}
