import { Component } from '@angular/core';
import {SubjectSampleService} from "../subject-sample.service";

@Component({
  selector: 'app-sample-1',
  templateUrl: './sample-1.component.html',
  styleUrls: ['./sample-1.component.scss']
})
export class Sample1Component {

  sampleValue = 0;
  messages: string[] = [];
  constructor(private subjectSampleService: SubjectSampleService) { }

  ngOnInit() {

    this.subjectSampleService.behaviorSubject$.subscribe(v => this.sampleValue = v);
    this.subjectSampleService.messageSubject$.subscribe(v => this.messages.push(v));
  }
}
