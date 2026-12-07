import { Component, inject, input, signal, effect } from '@angular/core';
import { User } from '../../models/user.model';
import { UserService } from '../../../../core/services/user.service';

@Component({
  imports: [],
  selector: 'app-user-details',
  styleUrl: './user-details.css',
  templateUrl: './user-details.html',
})
export class UserDetails {
  id = input.required<string>();
  user = signal<User | null>(null);
  private service = inject(UserService);
  constructor() { effect(() => this.service.getUserById(Number(this.id())).subscribe(user => this.user.set(user))); }
}
