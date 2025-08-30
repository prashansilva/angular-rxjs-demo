import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuardDemoComponent } from './guard-demo.component';

describe('GuardDemoComponent', () => {
  let component: GuardDemoComponent;
  let fixture: ComponentFixture<GuardDemoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GuardDemoComponent]
    });
    fixture = TestBed.createComponent(GuardDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
