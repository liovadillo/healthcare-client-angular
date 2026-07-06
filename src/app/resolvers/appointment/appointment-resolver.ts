import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
import { inject } from '@angular/core';
import { forkJoin } from 'rxjs';
import { AppointmentService } from '../../services/appointment/appointment';
import { DoctorService } from '../../services/doctor/doctor';
import { PatientService } from '../../services/patient/patient';

export const appointmentResolver: ResolveFn<any> = (route: ActivatedRouteSnapshot) => {
  const appointmentService = inject(AppointmentService);
  const doctorService = inject(DoctorService);
  const patientService = inject(PatientService);
  
  const id = Number(route.paramMap.get('id'));

  if(id) {
    return forkJoin({
      appointment: appointmentService.getById(id),
      doctors: doctorService.getAllActive(),
      patients: patientService.getAllActive()
    });
  }

  return forkJoin({
    doctors: doctorService.getAllActive(),
    patients: patientService.getAllActive()
  });
};