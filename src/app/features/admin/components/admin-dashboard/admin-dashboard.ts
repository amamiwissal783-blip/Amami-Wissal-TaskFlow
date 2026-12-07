import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({ selector: 'app-admin-dashboard', standalone: true, imports: [RouterLink], template: `<section class="rounded-xl bg-white p-6 shadow"><h1 class="text-3xl font-bold">Tableau de bord administration</h1><nav class="mt-5 flex gap-4"><a routerLink="/admin/projects" class="text-blue-700 underline">Projets</a><a routerLink="/admin/users" class="text-blue-700 underline">Utilisateurs</a></nav></section>` })
export class AdminDashboard {}
