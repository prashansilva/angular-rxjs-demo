import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Observable, of, delay, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}
  canActivate(): Observable<boolean> {
// Fake auth that allows after a short delay; flip to false to see navigation cancel
    return of(true).pipe(
      delay(200),
      map(allowed => {
        if (!allowed) this.router.navigateByUrl('/intro');
        return allowed;
      })
    );
  }
}
