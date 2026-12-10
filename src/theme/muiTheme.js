import { createTheme } from '@mui/material/styles';

const light = {
  primary: { main: '#8f432f', dark: '#683223', contrastText: '#fffdf8' },
  secondary: { main: '#486457' },
  background: { default: '#fcf9f3', paper: '#fffdf8' },
  text: { primary: '#30251f', secondary: '#624f43' },
  divider: '#dfd1c1',
};

const dark = {
  primary: { main: '#f0a88c', dark: '#dd8f70', contrastText: '#29201b' },
  secondary: { main: '#a9c8b3' },
  background: { default: '#241d19', paper: '#2e2520' },
  text: { primary: '#f7ede3', secondary: '#d8c3b4' },
  divider: '#59483e',
};

export const muiTheme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: { light: { palette: light }, dark: { palette: dark } },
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
