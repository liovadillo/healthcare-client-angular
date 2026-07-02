import { Component, OnInit } from '@angular/core';
import { PatientService } from '../../services/patient/patient';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { PatientDTO } from '../../models/patient/patient.model';
import { PatientForm } from '../patient-form/patient-form';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patient-form-container',
  imports: [CommonModule, PatientForm],
  templateUrl: './patient-form-container.html',
  styleUrl: './patient-form-container.css',
})
export class PatientFormContainer implements OnInit {

  patient$: Observable<PatientDTO> | null = null;

  constructor(
    private patientService: PatientService,
    private route: ActivatedRoute
  ){}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if(id){
      this.patient$ = this.patientService.getById(id);      
    }
  }

}
