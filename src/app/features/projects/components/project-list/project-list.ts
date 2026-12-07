import {
  Component,
  computed,
  effect,
  inject,
  signal
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import {
  Project
} from '../../models/project.model';

import {
  Task
} from '../../models/task.model';

import {
  User
} from '../../../users/models/user.model';

import {
  ProjectService
} from '../../../../core/services/project.service';

import {
  UserService
} from '../../../../core/services/user.service';

import {
  NotificationService
} from '../../../../core/services/notification';

import {
  TaskService
} from '../../../../core/services/task';

import {
  TaskStatusChange
} from '../../models/task-status-change.model';

import {
  TaskDelete
} from '../../models/task-delete.model';

import {
  ProjectCard
} from '../project-card/project-card';


@Component({
  selector: 'app-project-list',

  imports: [
    FormsModule,
    RouterLink,
    ProjectCard
  ],

  templateUrl:
    './project-list.html',

  styleUrl:
    './project-list.css'
})
export class ProjectList {

  private projectService =
    inject(ProjectService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  private userService =
    inject(UserService);

  private notificationService =
    inject(NotificationService);

  private taskService =
    inject(TaskService);


  projects =
    signal<Project[]>([]);

  users =
    signal<User[]>([]);

  searchTerm =
    signal('');

  loading =
    this.projectService.loading;

  error =
    this.projectService.error;


  filteredProjects =
    computed(() => {

      const term =
        this.searchTerm()
          .trim()
          .toLowerCase();

      if (!term) {
        return this.projects();
      }

      return this.projects()
        .filter(
          project =>
            project.name
              .toLowerCase()
              .includes(term)
        );

    });


  completedTasksByProject =
    computed(() => {

      const result:
        Record<number, number> = {};

      for (
        const project
        of this.projects()
      ) {

        result[project.id] =
          project.tasks
            .filter(
              task =>
                task.status ===
                'Terminé'
            )
            .length;

      }

      return result;

    });


  constructor() {

    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => this.searchTerm.set(params.get('q') ?? ''));
    effect(() => {
      const q = this.searchTerm();
      this.router.navigate([], { relativeTo: this.route, queryParams: { q: q || null }, queryParamsHandling: 'merge', replaceUrl: true });
    });

    this.projectService
      .getProjects()
      .subscribe({

        next: projects => {

          this.projects.set(
            projects
          );

        },

        error: error => {

          console.error(
            'Erreur chargement projets :',
            error
          );

        }

      });


    this.userService
      .getUsers()
      .subscribe({

        next: users => {

          this.users.set(
            users
          );

        },

        error: error => {

          console.error(
            'Erreur chargement utilisateurs :',
            error
          );

        }

      });

  }


  newProject(): void {

    void this.router.navigate(['/projects/new']);

  }


  onProjectSelected(
    project: Project
  ): void {

    void this.router.navigate(['/projects', project.id, 'edit']);

  }


  onTaskSaved(
  event: {
    projectId: number;
    task: Task;
  }
): void {

  const project =
    this.projects().find(
      project =>
        project.id === event.projectId
    );

  if (!project) {

    console.error(
      'Projet introuvable :',
      event.projectId
    );

    return;

  }


  const existingTask =
    project.tasks.find(
      task =>
        task.id === event.task.id
    );


  // MODIFICATION D'UNE TACHE
  if (existingTask) {

    this.taskService
      .updateTask(
        event.task.id,
        {
          ...event.task
        }
      )
      .subscribe({

        next: updatedTask => {

          this.projects.update(
            projects =>

              projects.map(
                project => {

                  if (
                    project.id !==
                    event.projectId
                  ) {

                    return project;

                  }

                  return {

                    ...project,

                    tasks:
                      project.tasks.map(
                        task => {

                          if (
                            task.id ===
                            updatedTask.id
                          ) {

                            return {
                              ...updatedTask
                            };

                          }

                          return task;

                        }
                      )

                  };

                }
              )

          );


          this.notificationService
            .show(
              'Tâche modifiée avec succès.'
            );

        },


        error: error => {

          console.error(
            'Erreur modification tâche :',
            error
          );

        }

      });


    return;

  }


  // AJOUT D'UNE TACHE
  this.taskService
    .addTask(
      event.projectId,
      event.task
    )
    .subscribe({

      next: createdTask => {

        this.projects.update(
          projects =>

            projects.map(
              project => {

                if (
                  project.id !==
                  event.projectId
                ) {

                  return project;

                }

                return {

                  ...project,

                  tasks: [
                    ...project.tasks,
                    createdTask
                  ]

                };

              }
            )

        );


        this.notificationService
          .show(
            'Tâche ajoutée avec succès.'
          );

      },


      error: error => {

        console.error(
          'Erreur ajout tâche :',
          error
        );

      }

    });

}


  onTaskStatusChange(
    event: TaskStatusChange
  ): void {

    if (
      event.projectId ===
      undefined
    ) {

      return;

    }


    this.projects.update(
      projects =>
        projects.map(
          project => {

            if (
              project.id !==
              event.projectId
            ) {

              return project;

            }


            return {

              ...project,

              tasks:
                project.tasks.map(
                  task => {

                    if (
                      task.id !==
                      event.taskId
                    ) {

                      return task;

                    }


                    return {

                      ...task,

                      status:
                        event.status

                    };

                  }
                )

            };

          }
        )
    );

  }


  onTaskDelete(
    event: TaskDelete
  ): void {

    if (
      event.projectId ===
      undefined
    ) {

      return;

    }


    this.projects.update(
      projects =>
        projects.map(
          project => {

            if (
              project.id !==
              event.projectId
            ) {

              return project;

            }


            return {

              ...project,

              tasks:
                project.tasks.filter(
                  task =>
                    task.id !==
                    event.taskId
                )

            };

          }
        )
    );

  }


  deleteProject(
    projectId: number
  ): void {

    this.projectService
      .deleteProject(
        projectId
      )
      .subscribe({

        next: () => {

          this.projects.update(
            projects =>
              projects.filter(
                project =>
                  project.id !==
                  projectId
              )
          );


          this.notificationService
            .show(
              'Projet supprimé avec succès.'
            );

        },


        error: error => {

          console.error(
            'Erreur suppression projet :',
            error
          );

        }

      });

  }


  private getNextProjectId():
    number {

    const validIds =
      this.projects()
        .map(
          project =>
            Number(
              project.id
            )
        )
        .filter(
          id =>
            Number.isFinite(
              id
            )
        );


    if (
      validIds.length ===
      0
    ) {

      return 1;

    }


    return (
      Math.max(
        ...validIds
      ) + 1
    );

  }

}
