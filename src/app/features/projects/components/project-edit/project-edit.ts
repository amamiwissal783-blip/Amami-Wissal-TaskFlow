import { Component, effect, inject, input, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../../../core/services/project.service';
import { ProjectForm } from '../project-form/project-form';
import { CanComponentDeactivate } from '../../../../core/guards/unsaved-changes.guard';

@Component({ selector: 'app-project-edit', standalone: true, imports: [ProjectForm], template: `<section class="py-6"><h1 class="mb-6 text-3xl font-bold">Modifier le projet</h1>@if(project(); as current){<app-project-form [projectToEdit]="current" (projectSaved)="save($event)"/>} @else {<p>Chargement du projet…</p>}</section>` })
export class ProjectEdit implements CanComponentDeactivate {
  id = input.required<string>();
  project = signal<Project | null>(null);
  private service = inject(ProjectService);
  private router = inject(Router);
  form = viewChild(ProjectForm);
  private saved = false;
  constructor() { effect(() => this.service.getProjectById(Number(this.id())).subscribe(project => this.project.set(project))); }
  canDeactivate(): boolean { const f = this.form(); return this.saved || !f?.dirty || window.confirm('Vous avez des modifications non enregistrées. Voulez-vous vraiment quitter cette page ?'); }
  save(project: Project): void { this.service.updateProject(Number(this.id()), project).subscribe(() => { this.saved = true; this.form()?.markSaved(); void this.router.navigate(['/projects', this.id()]); }); }
}
