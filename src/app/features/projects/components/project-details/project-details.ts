import { Component, computed, input, signal, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Project } from '../../models/project.model';
import { User } from '../../../users/models/user.model';
import { UserService } from '../../../../core/services/user.service';
import { TaskList } from '../task-list/task-list';
import { CommentForm } from '../comment-form/comment-form';

@Component({ selector: 'app-project-details', standalone: true, imports: [CurrencyPipe, DatePipe, RouterOutlet, RouterLink, TaskList, CommentForm], templateUrl: './project-details.html', styleUrl: './project-details.css' })
export class ProjectDetails {
  project = input.required<Project>();
  private userService = inject(UserService);
  users = signal<User[]>([]);
  completedTasks = computed(() => this.project().tasks.filter(task => task.status === 'Terminé').length);
  constructor() { this.userService.getUsers().subscribe(users => this.users.set(users)); }
}
