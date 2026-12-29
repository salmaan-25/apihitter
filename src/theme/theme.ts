import { createTheme } from "@mui/material/styles";
import { FONT_FAMILY_MONO, FONT_FAMILY_SANS } from "../constants/api";

export interface DesignTokens {
  codeSurface: string;
  onCodeSurface: string;
  codeMuted: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  outlineVariant: string;
  successContainer: string;
  onSuccessContainer: string;
  warningContainer: string;
  onWarningContainer: string;
  errorContainer: string;
  onErrorContainer: string;
  primaryContainer: string;
}

declare module "@mui/material/styles" {
  interface Theme {
    designTokens: DesignTokens;
  }
  interface ThemeOptions {
    designTokens?: DesignTokens;
  }
}

export const designTokens: DesignTokens = {
  codeSurface: "#0F172A",
  onCodeSurface: "#E2E8F0",
  codeMuted: "#94A3B8",
  surfaceContainerLowest: "#FFFFFF",
  surfaceContainerLow: "#EFF4FF",
  surfaceContainer: "#E5EEFF",
  outlineVariant: "#C4C5D7",
  successContainer: "#DCFCE7",
  onSuccessContainer: "#14532D",
  warningContainer: "#FEF3C7",
  onWarningContainer: "#78350F",
  errorContainer: "#FFDAD6",
  onErrorContainer: "#93000A",
  primaryContainer: "#1D4ED8",
};

const appTheme = createTheme({
  designTokens,
  palette: {
    mode: "light",
    primary: {
      main: "#0037B0",
      dark: "#1D4ED8",
      light: "#CAD3FF",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#006398",
      light: "#E7F2FF",
      dark: "#00476E",
      contrastText: "#FFFFFF",
    },
    success: {
      main: "#15803D",
      light: "#DCFCE7",
      dark: "#14532D",
      contrastText: "#FFFFFF",
    },
    warning: {
      main: "#B45309",
      light: "#FEF3C7",
      dark: "#78350F",
      contrastText: "#FFFFFF",
    },
    error: {
      main: "#BA1A1A",
      light: "#FFDAD6",
      dark: "#93000A",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#F8F9FF",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0B1C30",
      secondary: "#434655",
    },
    divider: "#C4C5D7",
  },
  shape: {
    borderRadius: 6,
  },
  spacing: 4,
  typography: {
    fontFamily: FONT_FAMILY_SANS,
    h1: {
      fontSize: "2.75rem",
      lineHeight: 52 / 44,
      letterSpacing: "-0.75px",
      fontWeight: 600,
    },
    h2: {
      fontSize: "1.75rem",
      lineHeight: 36 / 28,
      letterSpacing: "-0.25px",
      fontWeight: 600,
    },
    h3: {
      fontSize: "1.25rem",
      lineHeight: 28 / 20,
      letterSpacing: "0px",
      fontWeight: 600,
    },
    subtitle1: {
      fontSize: "1rem",
      lineHeight: 24 / 16,
      letterSpacing: "0px",
      fontWeight: 600,
    },
    body1: {
      fontSize: "0.875rem",
      lineHeight: 20 / 14,
      letterSpacing: "0px",
      fontWeight: 400,
    },
    body2: {
      fontSize: "0.75rem",
      lineHeight: 18 / 12,
      letterSpacing: "0px",
      fontWeight: 400,
    },
    button: {
      fontSize: "0.875rem",
      lineHeight: 20 / 14,
      letterSpacing: "0.1px",
      fontWeight: 500,
      textTransform: "none",
    },
    caption: {
      fontSize: "0.75rem",
      lineHeight: 16 / 12,
      letterSpacing: "0.4px",
      fontWeight: 600,
    },
    overline: {
      fontSize: "0.75rem",
      lineHeight: 16 / 12,
      letterSpacing: "0.6px",
      fontWeight: 600,
      textTransform: "uppercase",
    },
  },
  transitions: {
    duration: {
      shortest: 120,
      shorter: 150,
      short: 200,
    },
    easing: {
      easeOut: "ease-out",
      easeInOut: "cubic-bezier(0.2, 0, 0, 1)",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          backgroundColor: "#F8F9FF",
          color: "#0B1C30",
          fontFamily: FONT_FAMILY_SANS,
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        },
        code: {
          fontFamily: FONT_FAMILY_MONO,
        },
        pre: {
          fontFamily: FONT_FAMILY_MONO,
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: "inherit",
        position: "static",
      },
      styleOverrides: {
        root: {
          backgroundColor: designTokens.surfaceContainerLowest,
          borderBottom: `1px solid ${designTokens.outlineVariant}`,
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        outlined: {
          borderColor: designTokens.outlineVariant,
          borderRadius: 10,
          backgroundColor: designTokens.surfaceContainerLowest,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 6,
          padding: "8px 16px",
          transitionDuration: "120ms",
          transitionTimingFunction: "ease-out",
        },
        sizeSmall: {
          padding: "4px 12px",
        },
        sizeLarge: {
          padding: "8px 24px",
        },
        outlined: {
          borderColor: designTokens.outlineVariant,
          color: "#0B1C30",
          backgroundColor: designTokens.surfaceContainerLowest,
          "&:hover": {
            borderColor: designTokens.outlineVariant,
            backgroundColor: designTokens.surfaceContainerLow,
          },
        },
      },
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            backgroundColor: "#0037B0",
            color: "#FFFFFF",
            "&:hover": {
              backgroundColor: designTokens.primaryContainer,
            },
          },
        },
      ],
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          backgroundColor: designTokens.surfaceContainerLowest,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: designTokens.outlineVariant,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#747686",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#0037B0",
            borderWidth: 1,
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 40,
          borderBottom: `1px solid ${designTokens.outlineVariant}`,
        },
        indicator: {
          height: 2,
          backgroundColor: "#0037B0",
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 40,
          minWidth: "auto",
          padding: "8px 0",
          marginRight: 24,
          fontSize: "0.875rem",
          fontWeight: 500,
          textTransform: "none",
          color: "#434655",
          transition: "color 120ms ease-out",
          "&.Mui-selected": {
            color: "#0037B0",
          },
          "&:hover": {
            color: "#0B1C30",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          fontFamily: FONT_FAMILY_MONO,
          fontSize: "0.75rem",
          fontWeight: 500,
          fontVariantNumeric: "tabular-nums",
          height: 26,
        },
        outlined: {
          borderColor: designTokens.outlineVariant,
          backgroundColor: designTokens.surfaceContainerLow,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontSize: "0.8125rem",
          padding: "6px 12px",
        },
      },
    },
    MuiCheckbox: {
      defaultProps: {
        size: "small",
      },
      styleOverrides: {
        root: {
          padding: 4,
          color: designTokens.outlineVariant,
          "&.Mui-checked": {
            color: "#0037B0",
          },
        },
      },
    },
  },
});

export default appTheme;
