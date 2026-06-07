
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SettingsService {
  setUsername(name: string) {
    localStorage.setItem('username', name);
  }

  getUsername() {
    return localStorage.getItem('username');
  }
}
