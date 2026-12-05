import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    primary: { main: '#8f432f', dark: '#683223', contrastText: '#fffdf8' },
    secondary: { main: '#486457' },
    background: { default: '#fcf9f3', paper: '#fffdf8' },
    text: { primary: '#30251f', secondary: '#624f43' },
    divider: '#dfd1c1',
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Segoe UI", Arial, sans-serif',
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiPaper: { defaultProps: { elevation: 0 } },
  },
});
