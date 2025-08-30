import { Component } from '@angular/core';
import {map} from "rxjs";
import {ActivatedRoute} from "@angular/router";

@Component({
  selector: 'app-route-params',
  templateUrl: './route-params.component.html',
  styleUrls: ['./route-params.component.scss']
})
export class RouteParamsComponent {
  id$ = this.route.params.pipe(map(p => p['id']));
  constructor(private route: ActivatedRoute) {}
}
