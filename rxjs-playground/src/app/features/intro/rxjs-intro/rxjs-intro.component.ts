import {Component, OnDestroy} from '@angular/core';
import {from, interval, Observable, of, take, timer} from "rxjs";

@Component({
  selector: 'app-rxjs-intro',
  templateUrl: './rxjs-intro.component.html',
  styleUrls: ['./rxjs-intro.component.scss']
})
export class RxjsIntroComponent implements OnDestroy {
  log: string[] = [];
  private teardown?: any;

  add(msg: string) { this.log.push(msg); }

  createManual$(): Observable<number> {
    return new Observable(sub => {
      [1,2,3].forEach(v => sub.next(v));
      sub.complete();
    });
  }

  demo() {
    this.log = [];
    this.createManual$().subscribe(v => this.add(`manual: ${v}`));
    of('A','B','C').subscribe(v => this.add(`of: ${v}`));
    from([10, 20, 30]).subscribe(v => this.add(`from: ${v}`));
    timer(200).subscribe(() => this.add('timer after 200ms'));
    this.teardown = interval(500).pipe(take(3)).subscribe(v => this.add(`interval: ${v}`));
  }

  ngOnDestroy() { this.teardown?.unsubscribe?.(); }
}
