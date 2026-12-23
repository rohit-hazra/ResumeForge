function FormField({ label, value, onChange, placeholder }) {
  const id = label.toLowerCase().replaceAll(" ", "-");
  return (
    <div className="field flex min-w-0 flex-col gap-2">
      <label className="text-xs font-semibold text-[#566774]" htmlFor={id}>{label}</label>
      <input
        id={id}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 min-w-0 border border-[#dfe4e0] bg-[#fffefa] px-3 text-sm text-[#263a49] outline-none transition placeholder:text-[#a0a9a9] focus:border-[#66838a] focus:ring-2 focus:ring-[#315f9e]/15"
      />
    </div>
  );
}
export default FormField;
