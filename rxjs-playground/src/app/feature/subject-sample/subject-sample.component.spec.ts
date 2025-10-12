import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectSampleComponent } from './subject-sample.component';

describe('SubjectSampleComponent', () => {
  let component: SubjectSampleComponent;
  let fixture: ComponentFixture<SubjectSampleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SubjectSampleComponent]
    });
    fixture = TestBed.createComponent(SubjectSampleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
