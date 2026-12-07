import {
  Injectable,
  inject,
  signal
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  Observable,
  catchError,
  finalize,
  map,
  throwError
} from 'rxjs';

import {
  Project
} from '../../features/projects/models/project.model';


@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  readonly id =
    Math.random();

  private http =
    inject(HttpClient);

  private readonly apiUrl =
    'http://localhost:3000/projects';


  loading =
    signal<boolean>(false);

  error =
    signal<string | null>(null);


  getProjects():
    Observable<Project[]> {

    this.loading.set(true);
    this.error.set(null);


    return this.http
      .get<Project[]>(
        this.apiUrl
      )
      .pipe(

        map(projects =>
          projects.map(
            project =>
              this.normalizeProject(
                project
              )
          )
        ),

        catchError(error => {

          this.error.set(
            'Impossible de charger les projets.'
          );

          return throwError(
            () => error
          );

        }),

        finalize(() => {

          this.loading.set(
            false
          );

        })

      );

  }

  getProjectById(id: number): Observable<Project> {
    this.loading.set(true);
    this.error.set(null);
    return this.http.get<Project>(`${this.apiUrl}/${id}`).pipe(
      map(project => this.normalizeProject(project)),
      catchError(error => {
        this.error.set('Impossible de charger le projet.');
        return throwError(() => error);
      }),
      finalize(() => this.loading.set(false))
    );
  }


  addProject(
    project: Project
  ): Observable<Project> {

    this.loading.set(true);
    this.error.set(null);


    return this.http
      .post<Project>(
        this.apiUrl,
        project
      )
      .pipe(

        map(project =>
          this.normalizeProject(
            project
          )
        ),

        catchError(error => {

          this.error.set(
            'Impossible d’ajouter le projet.'
          );

          return throwError(
            () => error
          );

        }),

        finalize(() => {

          this.loading.set(
            false
          );

        })

      );

  }


  updateProject(
    id: number,
    project: Project
  ): Observable<Project> {

    this.loading.set(true);
    this.error.set(null);


    console.log(
      'PATCH projet ID :',
      id
    );


    return this.http
      .patch<Project>(
        `${this.apiUrl}/${id}`,
        project
      )
      .pipe(

        map(project =>
          this.normalizeProject(
            project
          )
        ),

        catchError(error => {

          console.error(
            'Erreur PATCH projet :',
            error
          );

          this.error.set(
            'Impossible de modifier le projet.'
          );

          return throwError(
            () => error
          );

        }),

        finalize(() => {

          this.loading.set(
            false
          );

        })

      );

  }


  deleteProject(
    projectId: number
  ): Observable<void> {

    this.loading.set(true);
    this.error.set(null);


    return this.http
      .delete<void>(
        `${this.apiUrl}/${projectId}`
      )
      .pipe(

        catchError(error => {

          this.error.set(
            'Impossible de supprimer le projet.'
          );

          return throwError(
            () => error
          );

        }),

        finalize(() => {

          this.loading.set(
            false
          );

        })

      );

  }


  private normalizeProject(
    project: Project
  ): Project {

    return {

      ...project,

      id:
        Number(project.id),

      tasks:
        (project.tasks ?? [])
          .map(
            task => ({

              ...task,

              id:
                Number(task.id),

              assigneeId:
                task.assigneeId !==
                undefined

                  ? Number(
                      task.assigneeId
                    )

                  : undefined

            })
          )

    };

  }

}
