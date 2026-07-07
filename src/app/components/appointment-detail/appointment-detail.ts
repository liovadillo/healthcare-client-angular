import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AppointmentService } from '../../services/appointment/appointment';
import { AppointmentDetailDTO, AppointmentStatus } from '../../models/appointment/appointment.model';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-appointment-detail',
  imports: [CommonModule],
  templateUrl: './appointment-detail.html',
  styleUrl: './appointment-detail.css',
})
export class AppointmentDetail implements OnInit {

  appointment$: Observable<AppointmentDetailDTO> | null = null;
  errorMessage: string = '';
  AppointmentStatus = AppointmentStatus;
  showSuccess: boolean = false;
  showConfirmModal: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private appointmentService: AppointmentService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.showSuccess = this.route.snapshot.queryParamMap.get('saved') === 'true';
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.appointment$ = this.appointmentService.getById(id);
  }

  goUpdate(): void{
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.router.navigate(['/appointments', id, 'edit']);
  }
  goBack(): void {
    this.router.navigate(['/appointments']);
  }

  onDelete(): void{
    this.showConfirmModal = true;
  }

  confirmDelete(): void{
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.appointmentService.delete(id).subscribe({
      next: () => this.router.navigate(['/appointments'], { 
        queryParams: { deleted: true } 
      }),
      error: (err) => {
        this.errorMessage = err.error.message;
        console.error('Error deleting doctor')
        this.cdr.detectChanges();
      }                
    });
  }
  
}