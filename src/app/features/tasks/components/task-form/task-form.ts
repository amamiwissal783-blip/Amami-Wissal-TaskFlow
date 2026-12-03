import {
  Component,
  effect,
  inject,
  input,
  output,
  signal
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  Task,
  TaskPriority,
  TaskStatus
} from '../../../projects/models/task.model';

import {
  User
} from '../../../users/models/user.model';

import {
  UserService
} from '../../../../core/services/user.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {

  private formBuilder =
    inject(FormBuilder);

  private userService =
    inject(UserService);

  taskToEdit =
    input<Task | null>(null);

  taskSaved =
    output<Task>();

  users =
    signal<User[]>([]);

  priorities: TaskPriority[] = [
    'Haute',
    'Moyenne',
    'Basse'
  ];

  statuses: TaskStatus[] = [
    'En attente',
    'En cours',
    'Terminé'
  ];

  taskForm =
    this.formBuilder.group({

      title: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      description: [
        '',
        [
          Validators.maxLength(200)
        ]
      ],

      priority: [
        'Moyenne',
        [
          Validators.required
        ]
      ],

      status: [
        'En attente',
        [
          Validators.required
        ]
      ],

      dueDate: [
        '',
        [
          Validators.required
        ]
      ],

      assigneeId: [
        ''
      ]

    });

  constructor() {

    this.userService
      .getUsers()
      .subscribe({

        next: users => {
          this.users.set(users);
        },

        error: error => {
          console.error(
            'Erreur lors du chargement des utilisateurs :',
            error
          );
        }

      });

    effect(() => {

      const task =
        this.taskToEdit();

      if (task) {

        this.taskForm.patchValue({

          title:
            task.title,

          description:
            task.description ?? '',

          priority:
            task.priority,

          status:
            task.status,

          dueDate:
            task.dueDate ?? '',

          assigneeId:
            task.assigneeId !== undefined
              ? String(task.assigneeId)
              : ''

        });

      } else {

        this.resetForm();

      }

    });

  }

  get isEditMode(): boolean {

    return this.taskToEdit() !== null;

  }

  get title() {
    return this.taskForm.controls.title;
  }

  get description() {
    return this.taskForm.controls.description;
  }

  get priority() {
    return this.taskForm.controls.priority;
  }

  get status() {
    return this.taskForm.controls.status;
  }

  get dueDate() {
    return this.taskForm.controls.dueDate;
  }

  get assigneeId() {
    return this.taskForm.controls.assigneeId;
  }

  onSubmit(): void {

    if (this.taskForm.invalid) {

      this.taskForm.markAllAsTouched();

      return;

    }

    const values =
      this.taskForm.getRawValue();

    const task: Task = {

      id:
        this.taskToEdit()?.id ?? 0,

      title:
        values.title ?? '',

      description:
        values.description || undefined,

      priority:
        values.priority as TaskPriority,

      status:
        values.status as TaskStatus,

      dueDate:
        values.dueDate ?? '',

      assigneeId:
        values.assigneeId
          ? Number(values.assigneeId)
          : undefined

    };

    console.log(
      'Tâche validée :',
      task
    );

    this.taskSaved.emit(task);

    if (!this.isEditMode) {

      this.resetForm();

    }

  }

  resetForm(): void {

    this.taskForm.reset({

      title: '',

      description: '',

      priority:
        'Moyenne',

      status:
        'En attente',

      dueDate: '',

      assigneeId: ''

    });

  }

}
