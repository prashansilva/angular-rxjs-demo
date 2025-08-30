import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsyncFormDemoComponent } from './async-form-demo.component';

describe('AsyncFormDemoComponent', () => {
  let component: AsyncFormDemoComponent;
  let fixture: ComponentFixture<AsyncFormDemoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AsyncFormDemoComponent]
    });
    fixture = TestBed.createComponent(AsyncFormDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
