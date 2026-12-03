import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';
import { TaskForm } from '../../../tasks/components/task-form/task-form';
import {
  Project
} from '../../models/project.model';

import {
  User
} from '../../../users/models/user.model';

import {
  ProjectService
} from '../../../../core/services/project.service';

import {
  UserService
} from '../../../../core/services/user.service';

import { NotificationService } from '../../../../core/services/notification';

import {
  TaskStatusChange
} from '../../models/task-status-change.model';

import {
  TaskDelete
} from '../../models/task-delete.model';
import {
  Task
} from '../../models/task.model';
import {
  ProjectCard
} from '../project-card/project-card';
import { ThemeService } from '../../../../core/services/theme';

import { ProjectForm } from '../project-form/project-form';
@Component({
  selector: 'app-project-list',

  imports: [
    ProjectCard,
    FormsModule,
    ProjectForm,
    TaskForm
  ],

  templateUrl: './project-list.html',
  styleUrl: './project-list.css'
})
export class ProjectList {

  private projectService =
    inject(ProjectService);

  private userService =
    inject(UserService);

  private notificationService =
    inject(NotificationService);

  private themeService =
    inject(ThemeService);

  selectedTask =
  signal<Task | null>(null);

  selectedProject =
  signal<Project | null>(null);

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

newProject(): void {
  this.selectedProject.set(null);
}
newTask(): void {
  this.selectedTask.set(null);
}

editTask(
  task: Task
): void {

  this.selectedTask.set(task);

}

onTaskSaved(
  task: Task
): void {

  console.log(
    'Tâche reçue dans ProjectList :',
    task
  );

  this.selectedTask.set(null);

}

  editProject(
  project: Project
): void {

  this.selectedProject.set(
    project
  );

}

onProjectSelected(
  project: Project
): void {

  this.selectedProject.set(project);

}

onProjectSaved(
  project: Project
): void {

  console.log(
    'Projet reçu du formulaire :',
    project
  );

}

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
        .filter(project =>
          project.name
            .toLowerCase()
            .includes(term)
        );

    });

  completedTasksByProject =
    computed(() => {

      const result:
        Record<number, number>
        = {};

      for (
        const project
        of this.projects()
      ) {

        result[project.id] =
          project.tasks
            .filter(
              task =>
                task.status === 'Terminé'
            )
            .length;

      }

      return result;

    });

  constructor() {

    console.log(
      'ProjectList - ProjectService ID :',
      this.projectService.id
    );

    this.projectService
      .getProjects()
      .subscribe({

        next: projects => {
          this.projects.set(projects);
        }

      });

    this.userService
      .getUsers()
      .subscribe({

        next: users => {
          this.users.set(users);
        }

      });

  }



  onTaskStatusChange(
    event: TaskStatusChange
  ): void {

    if (
      event.projectId === undefined
    ) {
      return;
    }

    this.projects.update(
      projects =>

        projects.map(
          project => {

            if (
              project.id !== event.projectId
            ) {
              return project;
            }

            return {

              ...project,

              tasks:
                project.tasks.map(
                  task => {

                    if (
                      task.id !== event.taskId
                    ) {
                      return task;
                    }

                    return {
                      ...task,
                      status: event.status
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
      event.projectId === undefined
    ) {
      return;
    }

    this.projects.update(
      projects =>

        projects.map(
          project => {

            if (
              project.id !== event.projectId
            ) {
              return project;
            }

            return {

              ...project,

              tasks:
                project.tasks.filter(
                  task =>
                    task.id !== event.taskId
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
      .deleteProject(projectId)
      .subscribe({

        next: () => {

          this.projects.update(
            projects =>
              projects.filter(
                project =>
                  project.id !== projectId
              )
          );

          this.notificationService.show(
            'Projet supprimé avec succès.'
          );

        }

      });

  }

}
