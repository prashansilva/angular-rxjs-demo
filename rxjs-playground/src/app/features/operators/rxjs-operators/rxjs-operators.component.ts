import { Component } from '@angular/core';
import {combineLatest, debounceTime, filter, forkJoin, fromEvent, map, merge, of, scan, startWith, take} from "rxjs";

@Component({
  selector: 'app-rxjs-operators',
  templateUrl: './rxjs-operators.component.html',
  styleUrls: ['./rxjs-operators.component.scss']
})
export class RxjsOperatorsComponent {
  log: string[] = [];
  add(m: string) { this.log.push(m); }

  runBasic() {
    this.log = [];
    of(1,2,3,4,5).pipe(
      filter(n => n % 2 === 0),
      map(n => n * 10)
    ).subscribe(v => this.add(`filter+map => ${v}`));

    of('a','b','c').pipe(
      scan((acc, cur) => acc + cur, '')
    ).subscribe(v => this.add(`scan => ${v}`));

// merge two streams
    merge(of('left-1','left-2'), of('right-1')).subscribe(v => this.add(`merge => ${v}`));

    forkJoin({ a: of(1).pipe(take(1)), b: of(2).pipe(take(1)) })
      .subscribe(v => this.add('forkJoin => ' + JSON.stringify(v)));
  }

  runDebounce(input: HTMLInputElement) {
    this.log = [];
    fromEvent(input, 'input').pipe(
      map(() => input.value),
      debounceTime(300)
    ).subscribe(v => this.add(`debounced: ${v}`));
  }

  runCombineLatest(a: HTMLInputElement, b: HTMLInputElement) {
    this.log = [];
    const a$ = fromEvent(a, 'input').pipe(map(() => a.value), startWith(a.value));
    const b$ = fromEvent(b, 'input').pipe(map(() => b.value), startWith(b.value));

    combineLatest([a$, b$]).pipe(
      map(([x,y]) => `${x}-${y}`)
    ).subscribe(v => this.add(`combineLatest: ${v}`));
  }
}
