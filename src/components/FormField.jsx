import { MenuItem, TextField } from '@mui/material';

export function FormField({ id, label, value, error, onChange, options, multiline, maxLength, ...inputProps }) {
  return <TextField id={id} label={label} value={value} error={Boolean(error)} helperText={error}
    onChange={(event) => onChange(id, event.target.value)} multiline={multiline} minRows={multiline ? 3 : undefined}
    select={Boolean(options)} slotProps={maxLength ? { htmlInput: { maxLength } } : undefined} {...inputProps}>
    {options?.map(([key, text]) => <MenuItem key={key} value={key}>{text}</MenuItem>)}
  </TextField>;
}
