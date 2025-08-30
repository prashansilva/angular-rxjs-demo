import { Component } from '@angular/core';
import {AsyncSubject, BehaviorSubject, ReplaySubject, Subject} from "rxjs";

@Component({
  selector: 'app-rxjs-subjects',
  templateUrl: './rxjs-subjects.component.html',
  styleUrls: ['./rxjs-subjects.component.scss']
})
export class RxjsSubjectsComponent {
  log: string[] = [];
  add(m: string) { this.log.push(m); }

  run() {
    this.log = [];
    const s = new Subject<number>();
    s.subscribe(v => this.add(`S-A: ${v}`));
    s.next(1); s.next(2);
    s.subscribe(v => this.add(`S-B: ${v}`));
    s.next(3); s.complete();

    const b = new BehaviorSubject(0);
    b.subscribe(v => this.add(`B-A: ${v}`));
    b.next(10);
    b.subscribe(v => this.add(`B-B: ${v}`));

    const r = new ReplaySubject<number>(2);
    r.next(100); r.next(200); r.next(300);
    r.subscribe(v => this.add(`R-A: ${v}`));

    const a = new AsyncSubject<number>();
    a.subscribe(v => this.add(`A-A: ${v}`));
    a.next(7); a.next(8); a.complete();
  }
}
