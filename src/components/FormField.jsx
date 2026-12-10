export function FormField({ id, label, value, error, onChange, options, multiline, ...inputProps }) {
  const control = {
    id, value, 'aria-invalid': Boolean(error), 'aria-describedby': error ? id + '-error' : undefined,
    onChange: (event) => onChange(id, event.target.value), ...inputProps,
  };
  return <label htmlFor={id}>{label}
    {options ? <select {...control}>
      <option value="">Выбери изделие</option>
      {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
    </select> : multiline ? <textarea {...control} rows={3} /> : <input {...control} />}
    {error && <span id={id + '-error'} className="field-error">{error}</span>}
  </label>;
}
