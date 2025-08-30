import { Component } from '@angular/core';
import {concatMap, delay, exhaustMap, fromEvent, mergeMap, Observable, of, switchMap} from "rxjs";

function fakeSave(payload: string, tag: string): Observable<string> {
  return of(`[${tag}] saved: ${payload}`).pipe(delay(400));
}

@Component({ selector: 'app-rxjs-higher-order', templateUrl: './rxjs-higher-order.component.html' })
export class RxjsHigherOrderComponent {
  log: string[] = [];
  add(m: string) { this.log.push(m); }

  attach(btn: HTMLButtonElement, input: HTMLInputElement) {
    this.log = [];
    const clicks$ = fromEvent(btn, 'click');

    // switchMap: cancel previous
    clicks$.pipe(switchMap(() => fakeSave(input.value, 'switchMap'))).subscribe(v => this.add(v));

    // mergeMap: parallel
    clicks$.pipe(mergeMap(() => fakeSave(input.value, 'mergeMap'))).subscribe(v => this.add(v));

    // concatMap: queue
    clicks$.pipe(concatMap(() => fakeSave(input.value, 'concatMap'))).subscribe(v => this.add(v));

    // exhaustMap: ignore while active
    clicks$.pipe(exhaustMap(() => fakeSave(input.value, 'exhaustMap'))).subscribe(v => this.add(v));
  }
}
