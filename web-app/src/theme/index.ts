import { createTheme, SimplePaletteColorOptions } from '@mui/material/styles';

// Define primary color
const primary: SimplePaletteColorOptions = {
  main: '#dc004e',
  light: '#ff5c8d',
  dark: '#9e0038',
  lighter: '#ff94b6',
  darker: '#6b001d',
  lighterChannel: '255 148 182',
  darkerChannel: '107 0 29',
};

// Define secondary color
const secondary: SimplePaletteColorOptions = {
  main: '#1976d2',
  light: '#63a4ff',
  dark: '#004ba0',
  lighter: '#a0d8ff',
  darker: '#003378',
  lighterChannel: '160 216 255',
  darkerChannel: '0 51 120',
};

// Define error color
const error: SimplePaletteColorOptions = {
  main: '#f44336',
  light: '#e57373',
  dark: '#d32f2f',
  lighter: '#ffcdd2',
  darker: '#b71c1c',
  lighterChannel: '255 205 210',
  darkerChannel: '183 28 28',
};

// Define warning color
const warning: SimplePaletteColorOptions = {
  main: '#ff9800',
  light: '#ffb74d',
  dark: '#f57c00',
  lighter: '#ffe0b2',
  darker: '#e65100',
  lighterChannel: '255 224 178',
  darkerChannel: '230 81 0',
};

// Define info color
const info: SimplePaletteColorOptions = {
  main: '#2196f3',
  light: '#64b5f6',
  dark: '#1976d2',
  lighter: '#bbdefb',
  darker: '#0d47a1',
  lighterChannel: '187 222 251',
  darkerChannel: '13 71 161',
};

// Define success color
const success: SimplePaletteColorOptions = {
  main: '#4caf50',
  light: '#81c784',
  dark: '#388e3c',
  lighter: '#c8e6c9',
  darker: '#1b5e20',
  lighterChannel: '200 230 201',
  darkerChannel: '27 94 32',
};

// Create MUI theme
const theme = createTheme({
  palette: {
    primary,
    secondary,
    error,
    warning,
    info,
    success,
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    text: {
      primary: '#212121',
      secondary: '#757575',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '2.5rem', fontWeight: 500 },
    h2: { fontSize: '2rem', fontWeight: 500 },
    h3: { fontSize: '1.75rem', fontWeight: 500 },
    h4: { fontSize: '1.5rem', fontWeight: 500 },
    h5: { fontSize: '1.25rem', fontWeight: 500 },
    h6: { fontSize: '1rem', fontWeight: 500 },
    subtitle1: { fontSize: '1rem', fontWeight: 400 },
    subtitle2: { fontSize: '0.875rem', fontWeight: 400 },
    body1: { fontSize: '1rem', fontWeight: 400 },
    body2: { fontSize: '0.875rem', fontWeight: 400 },
    button: { fontSize: '0.875rem', fontWeight: 500, textTransform: 'none' },
    caption: { fontSize: '0.75rem', fontWeight: 400 },
    overline: { fontSize: '0.75rem', fontWeight: 400, textTransform: 'uppercase' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: '8px', padding: '8px 16px' },
        contained: { boxShadow: 'none', '&:hover': { boxShadow: 'none' } },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: '12px', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)' },
      },
    },
    MuiTextField: {
      styleOverrides: { root: { borderRadius: '8px' } },
    },
  },
});

export default theme;
