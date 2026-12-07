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
  map,
  switchMap,
  throwError
} from 'rxjs';

import {
  Project
} from '../../features/projects/models/project.model';

import {
  Task
} from '../../features/projects/models/task.model';


@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private http =
    inject(HttpClient);


  private readonly apiUrl =
    'http://localhost:3000/projects';


  loading =
    signal(false);


  error =
    signal<string | null>(null);


  addTask(
    projectId: number,
    task: Task
  ): Observable<Task> {

    this.loading.set(true);
    this.error.set(null);


    return this.http
      .get<Project[]>(
        this.apiUrl
      )
      .pipe(

        switchMap(projects => {

          const project =
            projects.find(
              project =>
                Number(project.id) ===
                Number(projectId)
            );


          if (!project) {

            throw new Error(
              'Projet introuvable.'
            );

          }


          const allTasks =
            projects.flatMap(
              project =>
                project.tasks ?? []
            );


          const ids =
            allTasks.map(
              currentTask =>
                Number(
                  currentTask.id
                )
            );


          const newId =
            ids.length > 0
              ? Math.max(...ids) + 1
              : 1;


          const newTask: Task = {

            ...task,

            id:
              newId

          };


          const updatedTasks = [

            ...(project.tasks ?? []),

            newTask

          ];


          return this.http
            .patch<Project>(
              `${this.apiUrl}/${projectId}`,
              {
                tasks:
                  updatedTasks
              }
            )
            .pipe(

              map(() =>
                newTask
              )

            );

        }),


        catchError(error => {

          this.error.set(
            'Impossible d’ajouter la tâche.'
          );

          this.loading.set(
            false
          );

          return throwError(
            () => error
          );

        }),


        map(task => {

          this.loading.set(
            false
          );

          return task;

        })

      );

  }


  updateTask(
    id: number,
    task: Task
  ): Observable<Task> {

    this.loading.set(true);
    this.error.set(null);


    return this.http
      .get<Project[]>(
        this.apiUrl
      )
      .pipe(

        switchMap(projects => {

          const project =
            projects.find(
              project =>
                project.tasks
                  ?.some(
                    currentTask =>
                      Number(
                        currentTask.id
                      ) ===
                      Number(id)
                  )
            );


          if (!project) {

            throw new Error(
              'Tâche introuvable.'
            );

          }


          const updatedTask: Task = {

            ...task,

            id:
              id

          };


          const updatedTasks =
            project.tasks.map(
              currentTask => {

                if (
                  Number(
                    currentTask.id
                  ) ===
                  Number(id)
                ) {

                  return updatedTask;

                }


                return currentTask;

              }
            );


          return this.http
            .patch<Project>(
              `${this.apiUrl}/${project.id}`,
              {
                tasks:
                  updatedTasks
              }
            )
            .pipe(

              map(() =>
                updatedTask
              )

            );

        }),


        catchError(error => {

          this.error.set(
            'Impossible de modifier la tâche.'
          );

          this.loading.set(
            false
          );

          return throwError(
            () => error
          );

        }),


        map(task => {

          this.loading.set(
            false
          );

          return task;

        })

      );

  }

}
