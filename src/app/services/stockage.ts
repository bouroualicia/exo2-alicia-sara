import { Injectable } from '@angular/core';
import { Information } from '../models/information';

@Injectable({ providedIn: 'root' })
export class StockageService {
  private readonly key = 'lastInformation';
  private mem?: Information; // fallback mémoire si sessionStorage indispo

  private hasSessionStorage(): boolean {
    try {
      return typeof window !== 'undefined' && !!window.sessionStorage;
    } catch {
      return false;
    }
  }

  saveInformation(data: Information): void {
    if (this.hasSessionStorage()) {
      sessionStorage.setItem(this.key, JSON.stringify(data));
    } else {
      this.mem = data;
    }
  }

  getInformation(): Information | null {
    if (this.hasSessionStorage()) {
      const raw = sessionStorage.getItem(this.key);
      return raw ? (JSON.parse(raw) as Information) : null;
    }
    return this.mem ?? null;
  }

  clearInformation(): void {
    if (this.hasSessionStorage()) {
      sessionStorage.removeItem(this.key);
    } else {
      this.mem = undefined;
    }
  }
}
