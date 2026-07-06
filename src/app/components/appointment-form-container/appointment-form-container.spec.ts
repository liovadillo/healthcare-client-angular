import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppointmentFormContainer } from './appointment-form-container';

describe('AppointmentFormContainer', () => {
  let component: AppointmentFormContainer;
  let fixture: ComponentFixture<AppointmentFormContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppointmentFormContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(AppointmentFormContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
