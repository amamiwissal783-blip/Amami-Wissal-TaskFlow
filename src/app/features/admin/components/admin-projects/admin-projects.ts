import { Component, inject, signal } from '@angular/core';
import { ProjectService } from '../../../../core/services/project.service';
import { Project } from '../../../projects/models/project.model';

@Component({ selector: 'app-admin-projects', standalone: true, template: `<section class="rounded-xl bg-white p-6 shadow"><h1 class="mb-4 text-2xl font-bold">Administration des projets</h1>@for(project of projects(); track project.id){<p class="border-b py-2">{{project.name}} · {{project.status}}</p>}</section>` })
export class AdminProjects {
  projects = signal<Project[]>([]);
  constructor() { inject(ProjectService).getProjects().subscribe(projects => this.projects.set(projects)); }
}
