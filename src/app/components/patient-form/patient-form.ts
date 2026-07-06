import { Component, Input, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { PatientService } from '../../services/patient/patient';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CreatePatientDTO, PatientDTO, UpdatePatientDTO } from '../../models/patient/patient.model';

@Component({
  selector: 'app-patient-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './patient-form.html',
  styleUrl: './patient-form.css',
})
export class PatientForm implements OnInit {

  @Input() initialData: any = null;
  patientForm!: FormGroup;

   isEditMode: boolean = false;

  constructor(
    private location: Location,
    private patientService: PatientService,
    private router: Router,
    private fb: FormBuilder,
    private route: ActivatedRoute
  ){};

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.isEditMode = !!id;

    this.patientForm = this.fb.group({
      name:[this.initialData?.name ?? '', Validators.required],
      dateOfBirth: [this.initialData?.dateOfBirth ? new Date(this.initialData.dateOfBirth).toISOString().split('T')[0] : '', Validators.required],      
      age: [this.initialData?.age ?? ''],
      diagnosis: [this.initialData?.diagnosis ?? ''],
      isActive: [this.initialData?.isActive ?? true]    
    });
  }
  
  onSubmit(): void {
    if (this.patientForm.valid) {
      
      const id = Number(this.route.snapshot.paramMap.get('id'));

      if(this.isEditMode){
        const dto: UpdatePatientDTO = this.patientForm.value;

        this.patientService.update(id, dto).subscribe({
        next: (patient: PatientDTO) => {
          this.router.navigate(['/patients', patient.id], {
            queryParams: { saved: true }
          });
        },
        error: () => console.log('Error')
        });
      }
      else{
        const dto: CreatePatientDTO = this.patientForm.value;
        
        this.patientService.create(dto).subscribe({
        next: (patient: PatientDTO) => {
          this.router.navigate(['/patients', patient.id], {
            queryParams: { saved: true }
          });
        },
        error: () => console.log('Error')
        });
      }    
    }
  }
  
  goBack(): void{
    this.location.back();
  }
}
