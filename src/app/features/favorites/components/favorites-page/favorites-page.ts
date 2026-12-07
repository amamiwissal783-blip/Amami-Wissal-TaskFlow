import {
  Component,
  computed,
  inject
} from '@angular/core';
import { signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  FavoritesService
} from '../../../../core/services/favorites.service';

import {
  ProjectService
} from '../../../../core/services/project.service';

import {
  Project
} from '../../../projects/models/project.model';


@Component({
  selector: 'app-favorites-page',
  standalone: true,

  imports: [RouterLink],

  templateUrl:
    './favorites-page.html',

  styleUrl:
    './favorites-page.css'
})
export class FavoritesPage {

  private favoritesService =
    inject(FavoritesService);

  private projectService =
    inject(ProjectService);


  projects = signal<Project[]>([]);


  favoriteProjects =
    computed(() =>

      this.projects().filter(
        project =>
          this.favoritesService
            .isFavorite(
              project.id
            )
      )

    );


  constructor() {

    this.projectService
      .getProjects()
      .subscribe({

        next: projects => {

          this.projects.set(projects);

        },

        error: error => {

          console.error(
            'Erreur chargement favoris :',
            error
          );

        }

      });

  }

}
