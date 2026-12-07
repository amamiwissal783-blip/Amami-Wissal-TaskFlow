import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Project } from '../models/project.model';
import { ProjectService } from '../../../core/services/project.service';

export const projectResolver: ResolveFn<Project | RedirectCommand> = route => {
  const router = inject(Router);
  return inject(ProjectService).getProjectById(Number(route.paramMap.get('id'))).pipe(
    catchError(() => of(new RedirectCommand(router.parseUrl('/404'))))
  );
};
