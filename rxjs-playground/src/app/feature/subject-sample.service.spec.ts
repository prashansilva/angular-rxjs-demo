import { TestBed } from '@angular/core/testing';

import { SubjectSampleService } from './subject-sample.service';

describe('SubjectSampleService', () => {
  let service: SubjectSampleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SubjectSampleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
