import { Component } from '@angular/core';
import {catchError, delay, map, Observable, of, retry} from "rxjs";

function flaky(n: number): Observable<number> {
  return of(n).pipe(
    delay(200),
    map(v => {
      if (Math.random() < 0.5) throw new Error('Random failure');
      return v * 2;
    })
  );
}

@Component({ selector: 'app-rxjs-error-handling', templateUrl: './rxjs-error-handling.component.html' })
export class RxjsErrorHandlingComponent {
  log: string[] = [];
  add(m: string) { this.log.push(m); }

  run() {
    this.log = [];
    flaky(5).pipe(
      retry(2),
      catchError(err => of(`Handled: ${err.message}` as any))
    ).subscribe(v => this.add(String(v)));
  }
}
