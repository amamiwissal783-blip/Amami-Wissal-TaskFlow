import { Component, inject, viewChild } from '@angular/core';
import { Router } from '@angular/router';

import {
  ProjectForm
} from '../project-form/project-form';

import {
  Project
} from '../../models/project.model';
import { ProjectService } from '../../../../core/services/project.service';
import { CanComponentDeactivate } from '../../../../core/guards/unsaved-changes.guard';


@Component({
  selector: 'app-project-create',
  standalone: true,

  imports: [
    ProjectForm
  ],

  templateUrl:
    './project-create.html',

  styleUrl:
    './project-create.css'
})
export class ProjectCreate implements CanComponentDeactivate {
  private router = inject(Router);
  private projectService = inject(ProjectService);
  form = viewChild(ProjectForm);
  private saved = false;
  canDeactivate(): boolean { const f = this.form(); return this.saved || !f?.dirty || window.confirm('Vous avez des modifications non enregistrées. Voulez-vous vraiment quitter cette page ?'); }

  onProjectSaved(
    project: Project
  ): void {

    this.projectService.addProject({ ...project, id: undefined as unknown as number, tasks: [] }).subscribe(created => { this.saved = true; this.form()?.markSaved(); void this.router.navigate(['/projects', created.id]); });

  }

}
