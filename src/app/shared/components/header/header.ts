import {
  Component,
  inject
} from '@angular/core';

import {
  RouterLink,
  RouterLinkActive
} from '@angular/router';
import { ThemeService } from '../../../core/services/theme';
import { AuthService } from '../../../core/services/auth.service';

import {
  FavoritesService
} from '../../../core/services/favorites.service';


@Component({
  selector: 'app-header',
  standalone: true,

  imports: [
    RouterLink,
    RouterLinkActive
  ],

  templateUrl:
    './header.html',

  styleUrl:
    './header.css'
})
export class Header {

  favoritesService =
    inject(FavoritesService);
  themeService = inject(ThemeService);
  authService = inject(AuthService);

}
