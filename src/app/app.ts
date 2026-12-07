import { Component, DestroyRef, inject, signal } from '@angular/core';

import {
  RouterOutlet, Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError
} from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Header } from './shared/components/header/header';
import { Notification } from './shared/components/notification/notification';
import { RecentProjectsSidebar } from './shared/components/recent-projects-sidebar/recent-projects-sidebar';
import { ThemeService } from './core/services/theme';


@Component({
  selector: 'app-root',

  standalone: true,

  imports: [
    RouterOutlet, Header, Notification, RecentProjectsSidebar
  ],

  templateUrl:
    './app.html',

  styleUrl:
    './app.css'
})
export class App {
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  navigationLoading = signal(false);
  themeService = inject(ThemeService);
  constructor() {
    this.router.events.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(event => {
      if (event instanceof NavigationStart) this.navigationLoading.set(true);
      if (event instanceof NavigationEnd) {
        this.navigationLoading.set(false);
        console.log(event.urlAfterRedirects);
      }
      if (event instanceof NavigationCancel || event instanceof NavigationError) this.navigationLoading.set(false);
    });
  }
}
