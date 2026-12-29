import { createTheme } from '@mui/material/styles'

/**
 * The one place that controls how the app looks.
 * Change a color, font or corner radius here and every page follows.
 */
export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#b3a8de', dark: '#968ac6', contrastText: '#17131f' },
    background: { default: '#121012', paper: '#1c191d' },
    text: { primary: '#f4f1f5', secondary: '#aaa3ad' },
    divider: 'rgba(255, 255, 255, 0.1)',
  },

  // Square corners everywhere. Text fields set their own rounding below.
  shape: { borderRadius: 0 },

  typography: {
    fontFamily: "'Roboto Mono', monospace",
    h4: { fontWeight: 700, letterSpacing: '-0.02em' },
    h5: { fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },

  components: {
    MuiButton: { defaultProps: { disableElevation: true } },

    // Roboto Mono is a wide font, so dropdown text is a little smaller to fit phones.
    MuiSelect: { styleOverrides: { select: { fontSize: 13 } } },

    // Material UI lightens raised surfaces in dark mode. Keep them all one color.
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },

    // These two are round by default and ignore the shape setting above.
    MuiChip: { styleOverrides: { root: { borderRadius: 0 } } },
    MuiIconButton: { styleOverrides: { root: { borderRadius: 0 } } },

    // Text fields stay rounded. Also keep browser autofill from painting inputs bright blue.
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 10 },
        input: {
          borderRadius: 'inherit',
          '&:-webkit-autofill': {
            WebkitBoxShadow: '0 0 0 100px #1c191d inset',
            WebkitTextFillColor: '#f4f1f5',
          },
        },
      },
    },
  },
})
