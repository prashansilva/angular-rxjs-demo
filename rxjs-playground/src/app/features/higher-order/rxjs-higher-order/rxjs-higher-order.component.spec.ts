import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RxjsHigherOrderComponent } from './rxjs-higher-order.component';

describe('RxjsHigherOrderComponent', () => {
  let component: RxjsHigherOrderComponent;
  let fixture: ComponentFixture<RxjsHigherOrderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RxjsHigherOrderComponent]
    });
    fixture = TestBed.createComponent(RxjsHigherOrderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
