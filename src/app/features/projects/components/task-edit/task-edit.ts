import { Component, inject, input, signal, effect } from '@angular/core';
import { Router } from '@angular/router';
import { TaskForm } from '../../../tasks/components/task-form/task-form';
import { Task } from '../../models/task.model';
import { ProjectService } from '../../../../core/services/project.service';
import { TaskService } from '../../../../core/services/task';

@Component({ selector: 'app-task-edit', standalone: true, imports: [TaskForm], template: `<section class="mt-6 rounded-xl border bg-white p-5"><h3 class="text-xl font-bold">Modifier la tâche</h3>@if(task(); as current){<app-task-form [taskToEdit]="current" (taskSaved)="save($event)"/>} @else {<p>Chargement…</p>}<button class="mt-3 rounded bg-gray-200 px-4 py-2" (click)="cancel()">Annuler</button></section>` })
export class TaskEdit {
  id = input.required<string>();
  taskId = input.required<string>();
  task = signal<Task | null>(null);
  private projects = inject(ProjectService);
  private tasks = inject(TaskService);
  private router = inject(Router);
  constructor() { effect(() => { const projectId = Number(this.id()), taskId = Number(this.taskId()); this.projects.getProjectById(projectId).subscribe(project => this.task.set(project.tasks.find(task => task.id === taskId) ?? null)); }); }
  save(task: Task): void { this.tasks.updateTask(Number(this.taskId()), task).subscribe(() => this.router.navigate(['/projects', this.id()])); }
  cancel(): void { void this.router.navigate(['/projects', this.id()]); }
}
