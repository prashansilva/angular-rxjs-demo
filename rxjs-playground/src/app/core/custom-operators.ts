import { Observable, OperatorFunction } from 'rxjs';
import { finalize, tap } from 'rxjs/operators';

// Shows a spinner while source emits
export function withSpinner(toggle: (on: boolean) => void): OperatorFunction<any, any> {
  return (source: Observable<any>) => new Observable(observer => {
    toggle(true);
    return source.pipe(
      tap({
        next: v => observer.next(v),
        error: e => observer.error(e),
        complete: () => observer.complete()
      }),
      finalize(() => toggle(false))
    ).subscribe();
  });
}
