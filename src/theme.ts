import { createTheme, type PaletteOptions } from '@mui/material/styles'
import {
  green,
  primaryColor,
  purple,
  red,
  secondaryColor,
  yellow,
} from './constants/color'

const lightPalette: PaletteOptions = {
  error: {
    main: red[500],
    light: red[400],
    dark: red[600],
    contrastText: '#FFF',
  },
  info: {
    main: purple[500],
    light: purple[400],
    dark: purple[600],
    contrastText: '#FFF',
  },
  primary: {
    main: primaryColor[500],
    light: primaryColor[400],
    dark: primaryColor[600],
    contrastText: '#FFF',
  },
  secondary: {
    main: secondaryColor[500],
    light: secondaryColor[400],
    dark: secondaryColor[600],
    contrastText: '#FFF',
  },
  success: {
    main: green[500],
    light: green[400],
    dark: green[600],
    contrastText: '#FFF',
  },
  warning: {
    main: yellow[500],
    light: yellow[400],
    dark: yellow[600],
    contrastText: '#FFF',
  },
  background: {
    default: secondaryColor[100],
    paper: secondaryColor[200],
  },
}

const darkPalette: PaletteOptions = {
  error: {
    main: red[500],
    light: red[400],
    dark: red[600],
    contrastText: '#FFF',
  },
  info: {
    main: purple[500],
    light: purple[400],
    dark: purple[600],
    contrastText: '#FFF',
  },
  primary: {
    main: primaryColor[500],
    light: primaryColor[400],
    dark: primaryColor[600],
    contrastText: '#000',
  },
  secondary: {
    main: secondaryColor[500],
    light: secondaryColor[400],
    dark: secondaryColor[600],
    contrastText: '#FFF',
  },
  success: {
    main: green[500],
    light: green[400],
    dark: green[600],
    contrastText: '#000',
  },
  warning: {
    main: yellow[500],
    light: yellow[400],
    dark: yellow[600],
    contrastText: '#000',
  },
  background: {
    default: secondaryColor[950],
    paper: secondaryColor[900],
  },
}

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'class',
  },

  components: {
    MuiButton: {
      defaultProps: {
        variant: 'contained',
        size: 'large',
      },
    },
    MuiContainer: {
      defaultProps: { sx: { py: 2, maxWidth: 1000, mx: 'auto' } },
    },
    MuiPaper: {
      defaultProps: {
        sx: { p: 2 },
      },
    },
    MuiCard: {
      defaultProps: {
        sx: {},
      },

      styleOverrides: {
        root: ({ theme }) => ({
          boxShadow: '4px 4px 8px rgba(0, 0, 0, 0.4)',
          borderRadius: 16,
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'scale(1.02)',
            boxShadow: '8px 8px 16px rgba(0, 0, 0, 0.4)',
          },
          ...theme.applyStyles('dark', {
            boxShadow: '4px 4px 12px rgba(0, 0, 0, 1)',
            '&:hover': {
              boxShadow: '8px 8px 16px rgba(0, 0, 0, 1)',
            },
          }),
        }),
      },
    },
  },

  palette: lightPalette,

  colorSchemes: {
    light: { palette: lightPalette },
    dark: { palette: darkPalette },
  },

  typography: {},
})

export default theme
