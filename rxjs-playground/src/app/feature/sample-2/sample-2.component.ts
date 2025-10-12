import { Component } from '@angular/core';
import {SubjectSampleService} from "../subject-sample.service";

@Component({
  selector: 'app-sample-2',
  templateUrl: './sample-2.component.html',
  styleUrls: ['./sample-2.component.scss']
})
export class Sample2Component {

  sampleValue = 0;
  messages: string[] = [];
  constructor(private subjectSampleService: SubjectSampleService) { }

  ngOnInit() {

    this.subjectSampleService.behaviorSubject$.subscribe(v => this.sampleValue = v);
    this.subjectSampleService.messageSubject$.subscribe(v => this.messages.push(v));
  }
}
