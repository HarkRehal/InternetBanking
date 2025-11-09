export interface ComponentSlot {
  id: string;
  position: number;
  component: string;
  enabled: boolean;
  title: string;
}

export interface AvailableComponent {
  id: string;
  name: string;
  description: string;
}

export interface BrandingConfig {
  bankName: string;
  logoUrl: string;
  logoAlt: string;
  welcomeMessage: string;
  tagline: string;
  useFullWidthHeader?: boolean;
}

export interface ColorTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  onSurface: string;
  success: string;
  warning: string;
  error: string;
  gradientStart: string;
  gradientEnd: string;
}

export interface Typography {
  fontFamily: string;
  headingFont: string;
  fontSize: {
    small: string;
    medium: string;
    large: string;
    xlarge: string;
  };
  fontWeights: {
    light: number;
    normal: number;
    medium: number;
    bold: number;
  };
}

export interface LandingPageConfig {
  branding: BrandingConfig;
  theme: ColorTheme;
  typography: Typography;
  landingPageLayout: {
    slots: ComponentSlot[];
  };
  availableComponents: AvailableComponent[];
}