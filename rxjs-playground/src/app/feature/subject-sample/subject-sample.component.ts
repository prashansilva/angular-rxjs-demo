import { Component } from '@angular/core';
import {SubjectSampleService} from "../subject-sample.service";

@Component({
  selector: 'app-subject-sample',
  templateUrl: './subject-sample.component.html',
  styleUrls: ['./subject-sample.component.scss']
})
export class SubjectSampleComponent {

  public value = 0;
  public message = '';
  constructor(private subjectSampleService: SubjectSampleService) {

  }

  onIncrement() {
    this.value++;
    this.subjectSampleService.onSetBehaviourValue(this.value);
  }

  onSentMessage() {
    this.value++;
    this.subjectSampleService.sendMessage(this.message );
  }
}
