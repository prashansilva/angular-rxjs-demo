import { Injectable } from '@angular/core';
import {BehaviorSubject, ReplaySubject, Subject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class SubjectSampleService {

  private subject = new Subject<number>();
  subject$ = this.subject.asObservable();

  private behaviorSubject = new BehaviorSubject<number>(1);
  behaviorSubject$ = this.behaviorSubject.asObservable();

  private messageSubject = new ReplaySubject<string>(10);
  messageSubject$ = this.messageSubject.asObservable();
  constructor() { }

  onSetValue( value: number) {
    this.subject.next(value);
  }

  onSetBehaviourValue( value: number) {
    this.behaviorSubject.next(value);
  }

  sendMessage( message: string) {
    this.messageSubject.next(message);
  }
}
