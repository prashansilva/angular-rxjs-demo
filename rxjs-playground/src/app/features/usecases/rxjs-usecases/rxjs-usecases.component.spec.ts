import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RxjsUsecasesComponent } from './rxjs-usecases.component';

describe('RxjsUsecasesComponent', () => {
  let component: RxjsUsecasesComponent;
  let fixture: ComponentFixture<RxjsUsecasesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RxjsUsecasesComponent]
    });
    fixture = TestBed.createComponent(RxjsUsecasesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
