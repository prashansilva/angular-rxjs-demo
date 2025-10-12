import {Component, ElementRef, EventEmitter, Input, Output, ViewChild} from '@angular/core';
import {catchError, delay, map, Observable, of, retry, Subscription} from "rxjs";
import {Message} from "../../../core/model/message";
import {ChatService} from "../../../core/chat.service";


@Component({ selector: 'app-chat-user', templateUrl: './chat-user.component.html', styleUrls: ['./chat-user.component.scss'] })
export class ChatUserComponent {

  @Input() user: string = '';
  @Output() remove = new EventEmitter<void>();
  messages: Message[] = [];
  messageText = '';

  private sub?: Subscription;

  @ViewChild('userMessagesContainer', { static: true }) messagesContainer!: ElementRef<HTMLDivElement>;

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    // subscribe to the global message stream
    this.sub = this.chatService.messages$.subscribe((msg: Message) => {
      // push message in chronological order (old -> new)
      this.messages.push(msg);

      // if you want to limit a local buffer, uncomment:
      // if (this.messages.length > 500) this.messages.shift();

      // let DOM update then scroll to bottom
      setTimeout(() => this.scrollToBottom(), 0);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  sendAsUser() {
    const text = (this.messageText || '').trim();
    if (!text) return;

    // send via chat service as this user
    this.chatService.sendMessage(this.user, text);

    // clear composer
    this.messageText = '';
  }

  onRemove() {
    this.remove.emit();
  }

  trackById(index: number, item: Message) {
    return item.id;
  }

  private scrollToBottom() {
    try {
      const el = this.messagesContainer.nativeElement;
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    } catch {
      this.messagesContainer.nativeElement.scrollTop = this.messagesContainer.nativeElement.scrollHeight;
    }
  }
}
