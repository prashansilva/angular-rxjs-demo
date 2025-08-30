import { Component } from '@angular/core';
import {combineLatest, map, Observable, startWith, switchMap} from "rxjs";
import {withSpinner} from "../../../core/custom-operators";
import {ApiService, Item} from "../../../core/api.service";

@Component({
  selector: 'app-rxjs-usecases',
  templateUrl: './rxjs-usecases.component.html',
  styleUrls: ['./rxjs-usecases.component.scss']
})
export class RxjsUsecasesComponent {
  loading = false;
  category: Item['category'] | '' = '';
  maxPrice = 100;

  items$?: Observable<Item[]>;

  constructor(private api: ApiService) {}

  load() {
    const category$ = new Observable<Item['category'] | ''>(sub => sub.next(this.category))
      .pipe(startWith(this.category));

    const price$ = new Observable<number>(sub => sub.next(this.maxPrice))
      .pipe(startWith(this.maxPrice));

    this.items$ = combineLatest([category$, price$]).pipe(
      withSpinner(on => (this.loading = on)),
      switchMap(([cat, price]) =>
        this.api.filterItems(cat || undefined, price) // ✅ must return Observable<Item[]>
      )
    );
  }

  filter(cat: Item['category'] | '') {
    this.category = cat;
    this.load();
  }

  setPrice(event: Event) {
    const input = event.target as HTMLInputElement;
    this.maxPrice = input.valueAsNumber;
    this.load();
  }
}
