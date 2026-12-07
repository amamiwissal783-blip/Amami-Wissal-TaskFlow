import {
  AbstractControl,
  ValidationErrors
} from '@angular/forms';


export function noWhitespaceValidator(
  control: AbstractControl
): ValidationErrors | null {

  const value = control.value;

  if (
    typeof value === 'string' &&
    value.length > 0 &&
    value.trim().length === 0
  ) {
    return {
      whitespace: true
    };
  }

  return null;
}


export function futureOrTodayValidator(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) {
    return null;
  }

  const selectedDate =
    new Date(control.value + 'T00:00:00');

  const today =
    new Date();

  today.setHours(
    0,
    0,
    0,
    0
  );

  selectedDate.setHours(
    0,
    0,
    0,
    0
  );

  if (selectedDate < today) {

    return {
      pastDate: true
    };

  }

  return null;
}


export function completedTaskDateValidator(
  control: AbstractControl
): ValidationErrors | null {

  const status =
    control.get('status')?.value;

  const dueDate =
    control.get('dueDate')?.value;

  if (
    status === 'Terminé' &&
    !dueDate
  ) {

    return {
      completedWithoutDueDate: true
    };

  }

  return null;
}
