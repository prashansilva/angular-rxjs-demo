import { Injectable } from '@angular/core';
import {BehaviorSubject, map, Observable, shareReplay} from "rxjs";
import {ApiService, User} from "./api.service";

@Injectable({
  providedIn: 'root'
})
export class UserStore {
  private users$ = new BehaviorSubject<User[] | null>(null);

  constructor(private api: ApiService) {}

  load(): Observable<User[]> {
    if (!this.users$.value) {
      this.api.getUsers().subscribe(users => this.users$.next(users));
    }
    return this.users$.pipe(
      map(u => u ?? []),
      shareReplay({ bufferSize: 1, refCount: true })
    );
  }

  toggleActive(id: number) {
    const list = this.users$.value ?? [];
    this.users$.next(list.map(u => u.id === id ? ({ ...u, active: !u.active }) : u));
  }
}
