import { Component } from '@angular/core';
import {UserStore} from "../../../core/user.store";

@Component({
  selector: 'app-state-store-demo',
  templateUrl: './state-store-demo.component.html',
  styleUrls: ['./state-store-demo.component.scss']
})
export class StateStoreDemoComponent {
  users$ = this.store.load();
  constructor(private store: UserStore) {}
  toggle(id: number) { this.store.toggleActive(id); }
}
