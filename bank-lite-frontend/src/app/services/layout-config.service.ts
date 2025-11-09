import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { LandingPageConfig, ComponentSlot } from '../interfaces/layout-config.interface';
import { ThemeService } from './theme.service';

@Injectable({
  providedIn: 'root'
})
export class LayoutConfigService {
  private configSubject = new BehaviorSubject<LandingPageConfig | null>(null);
  public config$ = this.configSubject.asObservable();

  constructor(private http: HttpClient, private themeService: ThemeService) {
    this.loadConfig();
  }

  private loadConfig(): void {
    this.http.get<LandingPageConfig>('/config/layout-config.json')
      .subscribe({
        next: (config) => {
          this.configSubject.next(config);
          // Apply theme and branding when config is loaded
          this.themeService.applyTheme(config.theme, config.typography);
          this.themeService.applyBranding(config.branding);
        },
        error: (error) => {
          console.error('Failed to load layout configuration:', error);
        }
      });
  }

  getConfig(): Observable<LandingPageConfig | null> {
    return this.config$;
  }

  getCurrentConfig(): LandingPageConfig | null {
    return this.configSubject.value;
  }

  updateSlotConfiguration(slots: ComponentSlot[]): void {
    const currentConfig = this.getCurrentConfig();
    if (currentConfig) {
      currentConfig.landingPageLayout.slots = slots;
      this.configSubject.next(currentConfig);
    }
  }

  getEnabledSlots(): ComponentSlot[] {
    const config = this.getCurrentConfig();
    if (!config) return [];
    
    return config.landingPageLayout.slots
      .filter(slot => slot.enabled)
      .sort((a, b) => a.position - b.position);
  }
}