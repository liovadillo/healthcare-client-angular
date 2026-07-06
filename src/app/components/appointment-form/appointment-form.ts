import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppointmentDetailDTO, AppointmentStatus, CreateAppointmentDTO, UpdateAppointmentDTO } from '../../models/appointment/appointment.model';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AppointmentService } from '../../services/appointment/appointment';
import { DoctorDTO } from '../../models/doctor/doctor.model';
import { PatientDTO } from '../../models/patient/patient.model';

@Component({
  selector: 'app-appointment-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css',
})
export class AppointmentForm implements OnInit {

  @Input() initialData: any = null;
  @Input() doctors: DoctorDTO[] = [];
  @Input() patients: PatientDTO[] = [];

  appointmentForm!: FormGroup;
  AppointmentStatus = AppointmentStatus;
  isEditMode: boolean = false;
  errorMessage: string = '';


  constructor(
    private appointmentService: AppointmentService,
    private fb: FormBuilder,
    private location: Location,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ){}

ngOnInit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  this.isEditMode = !!id;

  this.appointmentForm = this.fb.group({
    doctorId: [this.initialData?.doctor?.id?.toString() ?? '', Validators.required],
    patientId: [this.initialData?.patient?.id?.toString() ?? '', Validators.required],
    startTime: [this.initialData?.startTime ? this.initialData.startTime.toString().slice(0, 16) : '', Validators.required],
    endTime: [this.initialData?.endTime ? this.initialData.endTime.toString().slice(0, 16) : '', Validators.required]
  });
}

  onSubmit():void {
    if(this.isEditMode){
      const id = Number(this.route.snapshot.paramMap.get('id'));
      const dto: UpdateAppointmentDTO = this.appointmentForm.value;
      //Update Appointment
      this.appointmentService.update(id, dto).subscribe({
        next: (appointment: AppointmentDetailDTO) => {
          this.router.navigate(['/appointments', appointment.id], {
            queryParams: { saved: true }
          });
        },
        error: (err) => {
          console.log('error completo:', err);
          console.log('err.error:', err.error);
          this.errorMessage = err.error.message;
          console.log(this.errorMessage );
          this.cdr.detectChanges();
        }
      });
    }
    else{
      //Create Appointment
      const dto: CreateAppointmentDTO = this.appointmentForm.value;
      this.appointmentService.create(dto).subscribe({
        next: (appointment: AppointmentDetailDTO) => {
          this.router.navigate(['/appointments', appointment.id], {
            queryParams: { saved: true }
          });
        },
        error: (err) => {
          console.log('error completo:', err);
          console.log('err.error:', err.error);

          this.errorMessage = err.error.message;
          console.log(this.errorMessage );
          this.cdr.detectChanges();
        }
      });
    }
  }

  goBack(): void{
    this.location.back();
  }

}
