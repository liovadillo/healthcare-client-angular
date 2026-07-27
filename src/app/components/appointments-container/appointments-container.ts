import { Component, OnInit, signal } from '@angular/core';
import { AppointmentDTO } from '../../models/appointment/appointment.model';
import { AppointmentService } from '../../services/appointment/appointment';
import { AppointmentList } from '../appointment-list/appointment-list';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { Pagination } from '../common/pagination/pagination';

@Component({
  selector: 'app-appointments-container',
  imports: [CommonModule, AppointmentList, Pagination],
  templateUrl: './appointments-container.html',
  styleUrl: './appointments-container.css',
})
export class AppointmentsContainer implements OnInit {

  appointments = signal<AppointmentDTO[]>([]);
  currentPage = signal<number>(1);
  pageSize = signal<number>(10);
  totalPages = signal<number>(0);   
  isLoading: boolean = false;
  errorMessage = signal<string>('');
  showDeleted = signal<boolean>(false);

  constructor(
    private appointmentService: AppointmentService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {    
    this.showDeleted.set(this.route.snapshot.queryParamMap.get('deleted') === 'true');
    this.loadAppointments();
  }

  onAppointmentSelected(id: number): void {
    this.router.navigate(['/appointments', id]);
  }

  onCreate(): void{
    this.router.navigate(['/appointments/create']);
  }

  loadAppointments(): void{
    this.appointmentService.getByPage(this.currentPage(), this.pageSize()).subscribe({
      next: (response) => {
        console.log(response);
        this.appointments.set(response.data);
        this.totalPages.set(response.totalPages);
      },
      error: (err) => {
        this.errorMessage = err.error.message;
        console.log(err.error.message);
      }
    }); 
  }

  onPageChanged(page: number): void {
    this.currentPage.set(page);
    this.loadAppointments();
  }

}