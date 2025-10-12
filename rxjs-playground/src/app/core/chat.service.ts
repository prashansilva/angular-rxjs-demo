import { Injectable } from '@angular/core';
import {Observable, ReplaySubject} from "rxjs";
import {Message} from "./model/message";

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  // ReplaySubject with buffer size 10
  private messagesSubject = new ReplaySubject<Message>(10);

  // public observable for components to subscribe
  messages$: Observable<Message> = this.messagesSubject.asObservable();

  sendMessage(from: string, text: string) {
    const msg: Message = {
      id: Math.random().toString(36).slice(2, 9),
      from,
      text,
      time: Date.now(),
    };

    // push into ReplaySubject — subscribers (including new ones) will receive it
    this.messagesSubject.next(msg);
  }
}
