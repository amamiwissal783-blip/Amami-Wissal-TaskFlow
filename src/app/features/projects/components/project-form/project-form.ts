import {
  Component,
  effect,
  input,
  output
} from '@angular/core';

import {
  FormsModule,
  NgForm
} from '@angular/forms';

import {
  Project
} from '../../models/project.model';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './project-form.html',
  styleUrl: './project-form.css'
})
export class ProjectForm {

  projectToEdit =
    input<Project | null>(null);

  projectSaved =
    output<Project>();

  project: Project =
    this.createEmptyProject();

  constructor() {

    effect(() => {

      const selected =
        this.projectToEdit();

      if (selected) {

        this.project = {
          ...selected,
          tasks: [
            ...selected.tasks
          ]
        };

      } else {

        this.project =
          this.createEmptyProject();

      }

    });

  }

  get isEditMode(): boolean {

    return this.projectToEdit() !== null;

  }

  onSubmit(
    form: NgForm
  ): void {

    if (form.invalid) {

      form.control.markAllAsTouched();

      return;

    }

    console.log(
      'Projet saisi :',
      this.project
    );

    this.projectSaved.emit({
      ...this.project,
      tasks: [
        ...this.project.tasks
      ]
    });

    if (!this.isEditMode) {

      form.resetForm();

      this.project =
        this.createEmptyProject();

    }

  }

  resetForm(
    form: NgForm
  ): void {

    form.resetForm();

    const selected =
      this.projectToEdit();

    if (selected) {

      this.project = {
        ...selected,
        tasks: [
          ...selected.tasks
        ]
      };

    } else {

      this.project =
        this.createEmptyProject();

    }

  }

  private createEmptyProject(): Project {

    return {
      id: 0,
      name: '',
      description: '',
      status: 'En attente',
      startDate: '',
      budget: 0,
      tasks: []
    };

  }

}
