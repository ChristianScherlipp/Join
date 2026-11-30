import { DOCUMENT, Service, computed, inject, signal } from '@angular/core';

/** The two available color themes */
export type Theme = 'light' | 'dark';

/** Key under which the chosen theme is stored in the browser. */
const THEME_STORAGE_KEY = 'join-theme';

/**
 * Holds the active color theme, applies it to the <html> element
 * and remembers it in the localStorage.
 */
@Service()
export class ThemeService {
    private readonly document = inject(DOCUMENT);

    /** The currently active theme. */
    readonly theme = signal<Theme>(this.loadTheme());

    /** True while the dark theme is active. */
    readonly isDark = computed(() => this.theme() === 'dark');

    constructor() {
        this.applyTheme(this.theme());
    }

    /**
     * Switches between light and dark and saves the new choice.
     */
    toggleTheme(): void {
        const nextTheme: Theme = this.isDark() ? 'light' : 'dark';
        this.theme.set(nextTheme);
        this.applyTheme(nextTheme);
        this.saveTheme(nextTheme);
    }

    /**
     * Ready the saved theme. Falls back to light if nothing is saved
     * 
     * @returns {Theme} The saved theme or "light".
     */
    private loadTheme(): Theme {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
        return savedTheme === 'dark' ? 'dark' : 'light';
    }

    /**
     * Sets the data-theme attribute on <html>, which activates the matching CSS variables.
     * 
     * @param {Theme} theme - The theme to apply.
     */
    private applyTheme(theme: Theme): void {
        this.document.documentElement.dataset['theme'] = theme;
    }

    /**
     * Stores the theme in the localStorage.
     * 
     * @param {Theme} theme - The theme to store.
     */
    private saveTheme(theme: Theme): void {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
}