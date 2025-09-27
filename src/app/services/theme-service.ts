import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly themeKey = 'isDarkThemeEnabled';
  private readonly _isDarkThemeEnabled$ = new BehaviorSubject<boolean>(false);

  constructor() {
    const storedTheme = localStorage.getItem(this.themeKey);
    if (storedTheme) {
      this._isDarkThemeEnabled$.next(storedTheme === "true");
      this.updateDocumentClass(storedTheme === "true");
    }
  }

  get isDarkThemeEnabled$() {
    return this._isDarkThemeEnabled$.asObservable();
  }

  get isDarkThemeEnabled(): boolean {
    return this._isDarkThemeEnabled$.value;
  }

  toggleTheme() {
    this.setDarkTheme(!this._isDarkThemeEnabled$.value);
  }

  setDarkTheme(isDark: boolean) {
    this._isDarkThemeEnabled$.next(isDark);
    localStorage.setItem(this.themeKey, String(isDark));
    this.updateDocumentClass(isDark);
  }

  private updateDocumentClass(isDark: boolean) {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", isDark);
    }
  }
}
