import { Component, OnInit } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { AppointmentDetailDTO } from '../../models/appointment/appointment.model';
import { ActivatedRoute } from '@angular/router';
import { AppointmentService } from '../../services/appointment/appointment';
import { AppointmentForm } from '../appointment-form/appointment-form';
import { CommonModule } from '@angular/common';
import { DoctorDTO } from '../../models/doctor/doctor.model';
import { PatientDTO } from '../../models/patient/patient.model';
import { DoctorService } from '../../services/doctor/doctor';
import { PatientService } from '../../services/patient/patient';

@Component({
  selector: 'app-appointment-form-container',
  imports: [CommonModule, AppointmentForm],
  templateUrl: './appointment-form-container.html',
  styleUrl: './appointment-form-container.css',
})
export class AppointmentFormContainer implements OnInit {

  //appointment$: Observable<AppointmentDetailDTO> | null = null; Not need as we pass data with appointment
  appointment: AppointmentDetailDTO | null = null;
  doctors: DoctorDTO[] = [];
  patients: PatientDTO[] = [];

  constructor(
    private route: ActivatedRoute
  ){}

  ngOnInit(): void {
    const data = this.route.snapshot.data['data'];
    this.doctors = data.doctors;
    this.patients = data.patients;
    this.appointment = data.appointment ?? null;
  }
}
