import {Component, OnInit} from '@angular/core';
import {SubjectSampleService} from "../subject-sample.service";

@Component({
  selector: 'app-sample-3',
  templateUrl: './sample-3.component.html',
  styleUrls: ['./sample-3.component.scss']
})
export class Sample3Component implements OnInit{

  sampleValue = 0;
  messages: string[] = [];
  constructor(private subjectSampleService: SubjectSampleService) { }

  ngOnInit() {

    this.subjectSampleService.behaviorSubject$.subscribe(v => this.sampleValue = v);
    this.subjectSampleService.messageSubject$.subscribe(v => this.messages.push(v));
  }
}
