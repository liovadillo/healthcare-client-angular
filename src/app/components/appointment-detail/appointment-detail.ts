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
  showStatusModal: boolean = false;
  pendingAction: 'confirm' | 'cancel' | 'complete' | null = null;

  constructor(
    private route: ActivatedRoute,
    private appointmentService: AppointmentService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.showSuccess = this.route.snapshot.queryParamMap.get('saved') === 'true';
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.appointment$ = this.appointmentService.getById(id);
  }

  goUpdate(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.router.navigate(['/appointments', id, 'edit']);
  }
  goBack(): void {
    this.router.navigate(['/appointments']);
  }

  onDelete(): void {
    this.showConfirmModal = true;
  }

  confirmDelete(): void {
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

  onStatusUpdate(action: 'confirm' | 'cancel' | 'complete'): void {
    this.pendingAction = action;
    this.showStatusModal = true;
  }

  confirmAction(): void {
    if (!this.pendingAction) return;

    const id = Number(this.route.snapshot.paramMap.get('id'));
    let action$: Observable<AppointmentDetailDTO> | null = null;

    if (this.pendingAction === 'confirm') {
      action$ = this.appointmentService.confirm(id);
    }
    else if (this.pendingAction === 'cancel') {
      action$ = this.appointmentService.cancel(id);
    }
    else if (this.pendingAction === 'complete') {
      action$ = this.appointmentService.complete(id);
    }

    if (!action$)
      return;

    action$.subscribe({
      next: () => {
        this.showStatusModal = false;
        this.appointment$ = this.appointmentService.getById(id);
        this.cdr.detectChanges();
      },
      error: (err) => this.errorMessage = err.error.message
    });
  }

  getStatusEmoji(status: AppointmentStatus): string {
    const emojis = {
      [AppointmentStatus.Scheduled]: '🟡',
      [AppointmentStatus.Confirmed]: '🔵',
      [AppointmentStatus.Completed]: '🟢',
      [AppointmentStatus.Cancelled]: '🔴'
    };
    return emojis[status] ?? '';
  }

}