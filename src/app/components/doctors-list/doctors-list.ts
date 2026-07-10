import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DoctorDTO } from '../../models/doctor/doctor.model';


@Component({
  selector: 'app-doctors-list',
  imports: [CommonModule],
  templateUrl: './doctors-list.html',
  styleUrl: './doctors-list.css',
})
export class DoctorsList {

  @Input() doctors: DoctorDTO[] = [];
  @Input() pageSize: number = 10;
  @Output() doctorSelected =  new EventEmitter<number>();

   onSelect(id: number): void {
    this.doctorSelected.emit(id);
  }

  getEmptyRows(): number[] {
    const empty = this.pageSize - this.doctors.length;
    return empty > 0 ? Array(empty).fill(0) : [];
  } 

}
