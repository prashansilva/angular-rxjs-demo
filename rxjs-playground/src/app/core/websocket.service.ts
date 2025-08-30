import {Injectable, OnDestroy} from '@angular/core';
import {interval, map, Observable, Subject, takeUntil} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class WebsocketService implements OnDestroy {
  private incoming$ = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor() {
    // Simulate server pings every 1s
    interval(1000).pipe(
      map(n => `server-ping-${n}`),
      takeUntil(this.destroy$)
    ).subscribe(msg => this.incoming$.next(msg));
  }

  messages(): Observable<string> { return this.incoming$.asObservable(); }
  send(message: string) { this.incoming$.next(`client: ${message}`); }
  ngOnDestroy() { this.destroy$.next(); this.destroy$.complete(); }
}
