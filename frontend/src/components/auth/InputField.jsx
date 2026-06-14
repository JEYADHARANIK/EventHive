function InputField({
  label,
  id,
  type = 'text',
  placeholder,
  register,
  error,
  autoComplete,
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-slate-200">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        {...register}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/60 focus:bg-white/8 focus:ring-4 focus:ring-cyan-400/10"
      />
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
    </div>
  )
}

export default InputField
