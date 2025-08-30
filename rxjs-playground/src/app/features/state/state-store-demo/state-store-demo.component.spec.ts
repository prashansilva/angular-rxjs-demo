import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StateStoreDemoComponent } from './state-store-demo.component';

describe('StateStoreDemoComponent', () => {
  let component: StateStoreDemoComponent;
  let fixture: ComponentFixture<StateStoreDemoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StateStoreDemoComponent]
    });
    fixture = TestBed.createComponent(StateStoreDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
