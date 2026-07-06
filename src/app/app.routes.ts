import { Routes } from '@angular/router';
import { AppointmentsContainer } from './components/appointments-container/appointments-container';
import { AppointmentDetail } from './components/appointment-detail/appointment-detail';
import { DoctorsContainer } from './components/doctors-container/doctors-container';
import { DoctorDetail } from './components/doctor-detail/doctor-detail';
import { PatientContainer } from './components/patient-container/patient-container';
import { PatientDetail } from './components/patient-detail/patient-detail';
import { DoctorFormContainer } from './components/doctor-form-container/doctor-form-container';
import { PatientFormContainer } from './components/patient-form-container/patient-form-container';
import { AppointmentFormContainer } from './components/appointment-form-container/appointment-form-container';
import { appointmentResolver } from './resolvers/appointment/appointment-resolver';

export const routes: Routes = [
  { path: '', redirectTo: 'appointments', pathMatch: 'full' },
  { path: 'appointments', component: AppointmentsContainer },
  { path: 'appointments/create', component: AppointmentFormContainer, resolve: { data: appointmentResolver } },
  { path: 'appointments/:id', component: AppointmentDetail },
  { path: 'appointments/:id/edit', component: AppointmentFormContainer, resolve: { data: appointmentResolver } },
  { path: 'doctors', component: DoctorsContainer },
  { path: 'doctors/create', component: DoctorFormContainer },
  { path: 'doctors/:id', component: DoctorDetail },
  { path: 'doctors/:id/edit', component: DoctorFormContainer },
  { path: 'patients', component: PatientContainer },
  { path: 'patients/create', component: PatientFormContainer },
  { path: 'patients/:id', component: PatientDetail },
  { path: 'patients/:id/edit', component: PatientFormContainer },
 
];
