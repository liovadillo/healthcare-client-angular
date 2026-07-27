import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentDTO, AppointmentStatus } from '../../models/appointment/appointment.model';


@Component({
  selector: 'app-appointment-list',
  imports: [CommonModule],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css',
})
export class AppointmentList {

  @Input() appointments: AppointmentDTO[] = [];
  @Input() pageSize: number = 10;
  @Output() appointmentSelected = new EventEmitter<number>();
  AppointmentStatus = AppointmentStatus;

  onSelect(id: number): void {
    this.appointmentSelected.emit(id);
  }

  getEmptyRows(): number[] {
    const empty = this.pageSize - this.appointments.length;
    return empty > 0 ? Array(empty).fill(0) : [];
  } 

}