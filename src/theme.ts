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
      defaultProps: { sx: { my: 4, maxWidth: 1000, mx: 'auto' } },
    },
    MuiPaper: {
      defaultProps: {
        sx: { p: 2 },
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
