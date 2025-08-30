import { Component } from '@angular/core';
import {WebsocketService} from "../../../core/websocket.service";

@Component({
  selector: 'app-websocket-demo',
  templateUrl: './websocket-demo.component.html',
  styleUrls: ['./websocket-demo.component.scss']
})
export class WebsocketDemoComponent {
  log: string[] = [];
  constructor(private ws: WebsocketService) {
    this.ws.messages().subscribe(m => this.log.push(m));
  }
  send(input: HTMLInputElement) { this.ws.send(input.value); input.value = ''; }
}
