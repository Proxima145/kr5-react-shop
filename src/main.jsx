import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { muiTheme } from './theme/muiTheme';
import './index.css';

createRoot(document.getElementById('root')).render(<StrictMode>
  <ThemeProvider theme={muiTheme} defaultMode="light">
    <CssBaseline />
    <BrowserRouter><App /></BrowserRouter>
  </ThemeProvider>
</StrictMode>);
