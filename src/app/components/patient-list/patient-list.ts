import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PatientDTO } from '../../models/patient/patient.model';

@Component({
  selector: 'app-patient-list',
  imports: [CommonModule],
  templateUrl: './patient-list.html',
  styleUrl: './patient-list.css',
})
export class PatientList {

@Input() patients: PatientDTO[] = [];
@Input() pageSize: number = 10;
@Output() selectedPatient = new EventEmitter<number>();

  onSelect(id: number): void {
    this.selectedPatient.emit(id);
  }

  getEmptyRows(): number[] {
    const empty = this.pageSize - this.patients.length;
    return empty > 0 ? Array(empty).fill(0) : [];
  } 

}
