import { Component, inject, signal } from '@angular/core';
import { UserService } from '../../../../core/services/user.service';
import { User } from '../../../users/models/user.model';

@Component({ selector: 'app-admin-users', standalone: true, template: `<section class="rounded-xl bg-white p-6 shadow"><h1 class="mb-4 text-2xl font-bold">Administration des utilisateurs</h1>@for(user of users(); track user.id){<p class="border-b py-2">{{user.name}} · {{user.email}}</p>}</section>` })
export class AdminUsers {
  users = signal<User[]>([]);
  constructor() { inject(UserService).getUsers().subscribe(users => this.users.set(users)); }
}
