// Theme configuration with orange and blue color scheme
import { createTheme } from '@mui/material/styles';

export const theme = {
  colors: {
    primary: {
      main: '#FF6600',  // Orange
      dark: '#E65C00',
      light: '#FF8A3D',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#1976D2',  // Blue
      dark: '#1565C0',
      light: '#4285F4',
      contrastText: '#ffffff'
    },
    background: {
      default: '#F5F7FA',
      paper: '#ffffff'
    },
    text: {
      primary: '#212121',
      secondary: '#757575',
      disabled: '#BDBDBD'
    },
    success: {
      main: '#4CAF50'
    },
    warning: {
      main: '#FF9800'
    },
    error: {
      main: '#F44336'
    },
    info: {
      main: '#2196F3'
    }
  },
  fonts: {
    heading: "'Poppins', sans-serif",
    body: "'Roboto', sans-serif"
  },
  spacing: 8,
  borderRadius: 8
};

// MUI Theme overrides for orange and blue theme
export const getTheme = () => createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: theme.colors.primary.main,
      dark: theme.colors.primary.dark,
      light: theme.colors.primary.light,
      contrastText: theme.colors.primary.contrastText
    },
    secondary: {
      main: theme.colors.secondary.main,
      dark: theme.colors.secondary.dark,
      light: theme.colors.secondary.light,
      contrastText: theme.colors.secondary.contrastText
    },
    background: {
      default: theme.colors.background.default,
      paper: theme.colors.background.paper
    },
    success: theme.colors.success,
    warning: theme.colors.warning,
    error: theme.colors.error,
    info: theme.colors.info
  },
  typography: {
    fontFamily: theme.fonts.body,
    h1: {
      fontFamily: theme.fonts.heading,
      fontWeight: 700
    },
    h2: {
      fontFamily: theme.fonts.heading,
      fontWeight: 600
    },
    h3: {
      fontFamily: theme.fonts.heading,
      fontWeight: 600
    },
    button: {
      fontFamily: theme.fonts.heading,
      fontWeight: 600,
      textTransform: 'none'
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 28,
          textTransform: 'none'
        },
        containedPrimary: {
          backgroundColor: theme.colors.primary.main,
          '&:hover': {
            backgroundColor: theme.colors.primary.dark
          }
        },
        containedSecondary: {
          backgroundColor: theme.colors.secondary.main,
          '&:hover': {
            backgroundColor: theme.colors.secondary.dark
          }
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: theme.colors.primary.main
        }
      }
    }
  }
});