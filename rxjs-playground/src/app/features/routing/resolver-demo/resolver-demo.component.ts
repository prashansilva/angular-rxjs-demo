import { Component } from '@angular/core';
import {ActivatedRoute} from "@angular/router";

@Component({
  selector: 'app-resolver-demo',
  templateUrl: './resolver-demo.component.html',
  styleUrls: ['./resolver-demo.component.scss']
})
export class ResolverDemoComponent {
  item = this.route.snapshot.data['item'];
  constructor(private route: ActivatedRoute) {}
}
