import {
  Component,
  effect,
  inject,
  input,
  output,
  viewChild
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  FormsModule,
  NgForm
} from '@angular/forms';

import {
  Project
} from '../../models/project.model';

import {
  ProjectService
} from '../../../../core/services/project.service';


@Component({
  selector: 'app-project-form',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl:
    './project-form.html',

  styleUrl:
    './project-form.css'
})
export class ProjectForm {

  private projectService =
    inject(ProjectService);


  projectToEdit =
    input<Project | null>(null);


  projectSaved =
    output<Project>();

  formRef = viewChild<NgForm>('projectForm');
  get dirty(): boolean { return this.formRef()?.dirty ?? false; }
  get submitted(): boolean { return this.formRef()?.submitted ?? false; }
  markSaved(): void { this.formRef()?.form.markAsPristine(); }


  loading =
    this.projectService.loading;


  error =
    this.projectService.error;


  project: Project =
    this.createEmptyProject();


  constructor() {

    effect(() => {

      const selectedProject =
        this.projectToEdit();

      if (selectedProject) {

        this.project = {

          ...selectedProject,

          tasks: [
            ...selectedProject.tasks
          ]

        };

      } else {

        this.project =
          this.createEmptyProject();

      }

    });

  }


  get isEditMode():
    boolean {

    return (
      this.projectToEdit() !==
      null
    );

  }


  onSubmit(
    form: NgForm
  ): void {

    if (form.invalid) {

      form.control
        .markAllAsTouched();

      return;

    }


    const projectToSave:
      Project = {

        ...this.project,

        name:
          this.project.name
            .trim(),

        description:
          this.project.description
            .trim(),

        tasks: [
          ...this.project.tasks
        ]

      };


    console.log(
      'Projet validé :',
      projectToSave
    );


    this.projectSaved.emit(
      projectToSave
    );

  }


  resetForm(
    form: NgForm
  ): void {

    const selectedProject =
      this.projectToEdit();


    if (selectedProject) {

      this.project = {

        ...selectedProject,

        tasks: [
          ...selectedProject.tasks
        ]

      };


      form.resetForm(
        this.project
      );

    } else {

      this.project =
        this.createEmptyProject();


      form.resetForm(
        this.project
      );

    }

  }


  private createEmptyProject():
    Project {

    return {

      id: 0,

      name: '',

      description: '',

      status:
        'En attente',

      startDate: '',

      budget: 0,

      tasks: []

    };

  }

}
