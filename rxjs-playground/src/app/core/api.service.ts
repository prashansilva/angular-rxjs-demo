import { Injectable } from '@angular/core';
import {delay, map, Observable, of, throwError} from "rxjs";

export interface User { id: number; name: string; email: string; active: boolean; }
export interface Item { id: number; title: string; category: 'book'|'movie'|'game'; price: number; }

const USERS: User[] = [
  { id: 1, name: 'Ada Lovelace', email: 'ada@example.com', active: true },
  { id: 2, name: 'Grace Hopper', email: 'grace@example.com', active: true },
  { id: 3, name: 'Alan Turing', email: 'alan@example.com', active: false },
];

const ITEMS: Item[] = [
  { id: 1, title: 'Functional Programming', category: 'book', price: 29 },
  { id: 2, title: 'Types & Errors', category: 'book', price: 39 },
  { id: 3, title: 'Quantum Quest', category: 'game', price: 59 },
  { id: 4, title: 'Angular Adventures', category: 'movie', price: 15 },
  { id: 5, title: 'RxJS Mastery', category: 'book', price: 49 },
];

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  getUsers(): Observable<User[]> { return of(USERS).pipe(delay(400)); }
  getUser(id: number): Observable<User> {
    const user = USERS.find(u => u.id === id);
    return user ? of(user).pipe(delay(300)) : throwError(() => new Error('User not found'));
  }
  isEmailTaken(email: string): Observable<boolean> {
    return of(USERS.some(u => u.email.toLowerCase() === email.toLowerCase())).pipe(delay(400));
  }
  getItems(): Observable<Item[]> { return of(ITEMS).pipe(delay(500)); }
  getItem(id: number): Observable<Item> {
    const item = ITEMS.find(i => i.id === id);
    return item ? of(item).pipe(delay(350)) : throwError(() => new Error('Item not found'));
  }
  filterItems(category?: Item['category'], maxPrice?: number): Observable<Item[]> {
    return this.getItems().pipe(
      map(items => items.filter(i => (category ? i.category === category : true) && (maxPrice ? i.price <= maxPrice : true)))
    );
  }
}
