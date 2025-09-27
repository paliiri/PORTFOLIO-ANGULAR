import { Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

  @Input() isDarkThemeEnabled = false;
  @Output() darkModeChange = new EventEmitter<boolean>();

  toggleDarkMode() {
    this.darkModeChange.emit(!this.isDarkThemeEnabled);
  }
}
