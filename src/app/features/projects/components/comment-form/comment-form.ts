import { Component } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { map, timer } from 'rxjs';

const emailExistsValidator: AsyncValidatorFn = (control: AbstractControl) =>
  timer(350).pipe(map((): ValidationErrors | null => ['existant@example.com', 'admin@taskflow.test'].includes(String(control.value).toLowerCase()) ? { emailExists: true } : null));

interface Comment { author: string; email: string; content: string; }

@Component({ selector: 'app-comment-form', standalone: true, imports: [ReactiveFormsModule], template: `
  <section class="mt-8 rounded-xl border bg-white p-5">
    <h2 class="mb-4 text-xl font-bold">Commentaires</h2>
    <form [formGroup]="form" (ngSubmit)="submit()" class="grid gap-3">
      <input formControlName="author" placeholder="Votre nom" class="rounded border px-3 py-2" />
      <input formControlName="email" type="email" placeholder="Votre courriel" class="rounded border px-3 py-2" />
      @if (form.controls.email.hasError('emailExists')) { <p class="text-sm text-red-600">Cette adresse courriel est déjà utilisée.</p> }
      <textarea formControlName="content" rows="3" placeholder="Votre commentaire" class="rounded border px-3 py-2"></textarea>
      <button [disabled]="form.invalid || form.pending" class="w-fit rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50">Ajouter commentaire</button>
    </form>
    @for (comment of comments; track $index) { <article class="mt-4 border-t pt-3"><strong>{{ comment.author }}</strong><p>{{ comment.content }}</p></article> }
  </section>` })
export class CommentForm {
  private fb = new FormBuilder();
  comments: Comment[] = [];
  form = this.fb.group({
    author: ['', Validators.required],
    email: ['', [Validators.required, Validators.email], [emailExistsValidator]],
    content: ['', [Validators.required, Validators.minLength(10)]]
  });
  submit(): void {
    if (this.form.invalid || this.form.pending) { this.form.markAllAsTouched(); return; }
    this.comments = [...this.comments, this.form.getRawValue() as Comment];
    this.form.reset();
  }
}
