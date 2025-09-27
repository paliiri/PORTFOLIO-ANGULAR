import { Component, OnInit } from '@angular/core';
import { ThemeService } from '../../services/theme-service';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.html',
})
export class Layout implements OnInit {
  isDarkThemeEnabled = false;
  // readonly themeKey = 'isDarkThemeEnabled';

  constructor(private themeService: ThemeService) { }

  ngOnInit() {
    this.themeService.isDarkThemeEnabled$.subscribe(isDark => {
      this.isDarkThemeEnabled = isDark
    });
  }

  onDarkModeChange(isDark: boolean) {
    this.themeService.setDarkTheme(isDark);
  }
}
