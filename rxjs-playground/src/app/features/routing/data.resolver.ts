import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { Observable } from 'rxjs';
import { ApiService, Item } from '../../core/api.service';

@Injectable({ providedIn: 'root' })
export class DataResolver implements Resolve<Item> {
  constructor(private api: ApiService) {}
  resolve(): Observable<Item> { return this.api.getItem(1); }
}
