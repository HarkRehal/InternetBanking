import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { BrandingConfig, ColorTheme, Typography } from '../interfaces/layout-config.interface';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private renderer: Renderer2;

  constructor(private rendererFactory: RendererFactory2) {
    this.renderer = this.rendererFactory.createRenderer(null, null);
  }

  applyTheme(theme: ColorTheme, typography: Typography): void {
    const root = document.documentElement;

    // Apply color theme as CSS custom properties
    this.renderer.setStyle(root, '--theme-primary', theme.primary);
    this.renderer.setStyle(root, '--theme-secondary', theme.secondary);
    this.renderer.setStyle(root, '--theme-accent', theme.accent);
    this.renderer.setStyle(root, '--theme-background', theme.background);
    this.renderer.setStyle(root, '--theme-surface', theme.surface);
    this.renderer.setStyle(root, '--theme-on-surface', theme.onSurface);
    this.renderer.setStyle(root, '--theme-success', theme.success);
    this.renderer.setStyle(root, '--theme-warning', theme.warning);
    this.renderer.setStyle(root, '--theme-error', theme.error);
    this.renderer.setStyle(root, '--theme-gradient-start', theme.gradientStart);
    this.renderer.setStyle(root, '--theme-gradient-end', theme.gradientEnd);

    // Apply typography
    this.renderer.setStyle(root, '--font-family', typography.fontFamily);
    this.renderer.setStyle(root, '--heading-font', typography.headingFont);
    this.renderer.setStyle(root, '--font-size-small', typography.fontSize.small);
    this.renderer.setStyle(root, '--font-size-medium', typography.fontSize.medium);
    this.renderer.setStyle(root, '--font-size-large', typography.fontSize.large);
    this.renderer.setStyle(root, '--font-size-xlarge', typography.fontSize.xlarge);
    this.renderer.setStyle(root, '--font-weight-light', typography.fontWeights.light.toString());
    this.renderer.setStyle(root, '--font-weight-normal', typography.fontWeights.normal.toString());
    this.renderer.setStyle(root, '--font-weight-medium', typography.fontWeights.medium.toString());
    this.renderer.setStyle(root, '--font-weight-bold', typography.fontWeights.bold.toString());

    // Apply gradient background
    const gradientBackground = `linear-gradient(135deg, ${theme.gradientStart} 0%, ${theme.gradientEnd} 100%)`;
    this.renderer.setStyle(root, '--theme-gradient', gradientBackground);
  }

  applyBranding(branding: BrandingConfig): void {
    // Update page title
    document.title = `${branding.bankName} - Dashboard`;
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      this.renderer.setAttribute(metaDescription, 'content', `${branding.bankName} - ${branding.tagline}`);
    }
  }
}