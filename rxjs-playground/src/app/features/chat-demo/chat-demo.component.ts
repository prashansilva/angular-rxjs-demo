import {Component, ElementRef, ViewChild} from '@angular/core';
import {Message} from "../../core/model/message";
import {ChatService} from "../../core/chat.service";
import {Subscription} from "rxjs";


@Component(
  { selector: 'app-chat-demo',
    templateUrl: './chat-demo.component.html',
  styleUrls: ['./chat-demo.component.scss']})
export class ChatDemoComponent {

  public users: string[] = [];
  public messageText: string = '';
  public newUserName: string = '';
  messages: Message[] = [];
  public subscription: Subscription = new Subscription();
  @ViewChild('messagesContainer', { static: true }) messagesContainer!: ElementRef<HTMLDivElement>;

  constructor(private chatService: ChatService) {
  }

  ngOnInit() {
    this.subscription = this.chatService.messages$.subscribe( message => {
      this.messages.push( message );

      // small timeout to ensure DOM updated, then scroll
      setTimeout(() => this.scrollToBottom(), 0);
    })
  }

  ngOnDestroy() {
    if( this.subscription ) {
      this.subscription.unsubscribe();
    }
  }

  sendMessage() {
    if (!this.messageText.trim()) return;

    this.chatService.sendMessage("admin", this.messageText);
    this.messageText = ''; // reset
  }

  trackById(index: number, item: Message) {
    return item.id;
  }

  private scrollToBottom() {
    try {
      const el = this.messagesContainer.nativeElement;
      // scroll smoothly to bottom
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    } catch (e) {
      // fallback
      this.messagesContainer.nativeElement.scrollTop = this.messagesContainer.nativeElement.scrollHeight;
    }
  }

  addUser() {
    const name = (this.newUserName || '').trim();
    if (!name) return;

    // optional: avoid duplicates
    if (this.users.includes(name)) {
      // you can show a toast or highlight the input — for now we just reset
      this.newUserName = '';
      return;
    }

    this.users.push(name);
    this.newUserName = '';
  }

  trackByName(index: number, item: string) {
    return item;
  }
}
