import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientFormContainer } from './patient-form-container';

describe('PatientFormContainer', () => {
  let component: PatientFormContainer;
  let fixture: ComponentFixture<PatientFormContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientFormContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(PatientFormContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
