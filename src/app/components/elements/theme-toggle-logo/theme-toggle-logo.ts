import { Component, computed, inject, input } from '@angular/core';
import { ThemeService } from '../../../services/theme-service';

/** Logo with dark lettering for light backgrounds. */
const LOGO_DARK = 'assets/icons/join_logo.svg';

/** Logo with white lettering for dark backgrounds. */
const LOGO_WHITE = 'assets/icons/join-logo-white.svg';

/**
 * Join logo whose square works as a switch between light and dark mode.
 * 
 * @example
 * <app-theme-toggle-logo />
 * <app-theme-toggle-logo variant="white" />
 */
@Component({
  imports: [],
  selector: 'app-theme-toggle-logo',
  styleUrl: './theme-toggle-logo.scss',
  templateUrl: './theme-toggle-logo.html',
})
export class ThemeToggleLogo {
  private readonly themeService = inject(ThemeService);

  /** "auto" follows the theme, "white" always shows the white logo (e.g. on the dark navbar). */
  readonly variant = input<'auto' | 'white'>('auto');

  /** Alternative text of the logo image. */
  readonly alt = input<string>('JOIN Logo');

  /** Path of the logo that fits the variant and the active theme. */
  readonly logoSrc = computed(() =>
    this.variant() === 'white' || this.themeService.isDark() ? LOGO_WHITE : LOGO_DARK
  );

  /** Tells screen readers which mode a click switches to. */
  readonly toggleLabel = computed(() =>
    this.themeService.isDark() ? 'Switch to light mode' : 'Switch to dark mode'
  );

  /**
   * Switches between light and dark mode.
   */
  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
