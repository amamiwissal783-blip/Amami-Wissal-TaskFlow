import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { TaskForm } from '../../../tasks/components/task-form/task-form';
import { Task } from '../../models/task.model';
import { TaskService } from '../../../../core/services/task';

@Component({ selector: 'app-task-create', standalone: true, imports: [TaskForm], template: `<section class="mt-6 rounded-xl border bg-white p-5"><h3 class="text-xl font-bold">Nouvelle tâche</h3><app-task-form (taskSaved)="save($event)" /><button class="mt-3 rounded bg-gray-200 px-4 py-2" (click)="cancel()">Annuler</button></section>` })
export class TaskCreate {
  id = input.required<string>();
  private tasks = inject(TaskService);
  private router = inject(Router);
  save(task: Task): void { this.tasks.addTask(Number(this.id()), task).subscribe(() => this.router.navigate(['/projects', this.id()])); }
  cancel(): void { void this.router.navigate(['/projects', this.id()]); }
}
