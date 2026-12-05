import { TextField } from '@mui/material';

export function FormField({ id, label, value, error, onChange, ...options }) {
  return (
    <TextField
      id={id} name={id} label={label} value={value}
      onChange={(event) => onChange(id, event.target.value)}
      error={Boolean(error)} helperText={error}
      fullWidth {...options}
    />
  );
}
