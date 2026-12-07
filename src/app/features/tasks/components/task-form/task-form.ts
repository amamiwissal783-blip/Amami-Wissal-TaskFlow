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
  Task
} from '../../../projects/models/task.model';

import {
  User
} from '../../../users/models/user.model';

import {
  UserService
} from '../../../../core/services/user.service';

import {
  TaskService
} from '../../../../core/services/task';

import {
  completedTaskDateValidator,
  futureOrTodayValidator,
  noWhitespaceValidator
} from '../../validators/task.validators';


@Component({
  selector: 'app-task-form',
  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule
  ],

  templateUrl:
    './task-form.html',

  styleUrl:
    './task-form.css'
})
export class TaskForm {

  private formBuilder =
    inject(FormBuilder);

  private userService =
    inject(UserService);

  private taskService =
    inject(TaskService);


  taskToEdit =
    input<Task | null>(null);


  taskSaved =
    output<Task>();


  users =
    signal<User[]>([]);


  loading =
    this.taskService.loading;


  error =
    this.taskService.error;


  priorities = [
    'Haute',
    'Moyenne',
    'Basse'
  ];


  statuses = [
    'En attente',
    'En cours',
    'Terminé'
  ];


  taskForm =
    this.formBuilder.group(
      {

        title: [
          '',
          [
            Validators.required,
            Validators.minLength(3),
            noWhitespaceValidator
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
            Validators.required,
            futureOrTodayValidator
          ]
        ],

        assigneeId: [
          ''
        ]

      },

      {
        validators:
          completedTaskDateValidator
      }

    );


  constructor() {

    this.userService
      .getUsers()
      .subscribe({

        next: users => {

          this.users.set(
            users
          );

        },

        error: error => {

          console.error(
            'Erreur chargement utilisateurs :',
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
            task.assigneeId !==
            undefined
              ? String(
                  task.assigneeId
                )
              : ''

        });

      } else {

        this.resetForm();

      }

    });

  }


  get isEditMode():
    boolean {

    return (
      this.taskToEdit() !==
      null
    );

  }


  get title() {

    return this.taskForm
      .controls
      .title;

  }


  get description() {

    return this.taskForm
      .controls
      .description;

  }


  get priority() {

    return this.taskForm
      .controls
      .priority;

  }


  get status() {

    return this.taskForm
      .controls
      .status;

  }


  get dueDate() {

    return this.taskForm
      .controls
      .dueDate;

  }


  get assigneeId() {

    return this.taskForm
      .controls
      .assigneeId;

  }


  onSubmit(): void {

    if (
      this.taskForm.invalid
    ) {

      this.taskForm
        .markAllAsTouched();

      return;

    }


    const values =
      this.taskForm
        .getRawValue();


    const task: Task = {

      id:
        this.taskToEdit()
          ?.id
        ?? 0,

      title:
        values.title
          ?.trim()
        ?? '',

      description:
        values.description
          ?.trim()
        ?? '',

      priority:
        values.priority as
          'Haute' |
          'Moyenne' |
          'Basse',

      status:
        values.status as
          'En attente' |
          'En cours' |
          'Terminé',

      dueDate:
        values.dueDate
        ?? '',

      assigneeId:
        values.assigneeId

          ? Number(
              values.assigneeId
            )

          : undefined

    };


    console.log(
      'Tâche validée :',
      task
    );


    this.taskSaved.emit(
      task
    );

  }


  resetForm(): void {

    const task =
      this.taskToEdit();


    if (task) {

      this.taskForm.reset({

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
          task.assigneeId !==
          undefined

            ? String(
                task.assigneeId
              )

            : ''

      });

      return;

    }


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