import { Component, OnInit, signal } from '@angular/core';
import { DoctorService } from '../../services/doctor/doctor';
import { DoctorDTO } from '../../models/doctor/doctor.model';
import { CommonModule } from '@angular/common';
import { DoctorsList } from '../doctors-list/doctors-list';
import { ActivatedRoute, Router } from '@angular/router';
import { Pagination } from '../common/pagination/pagination';

@Component({
  selector: 'app-doctors-container',
  imports: [CommonModule, DoctorsList, Pagination],
  templateUrl: './doctors-container.html',
  styleUrl: './doctors-container.css',
})
export class DoctorsContainer implements OnInit {

  doctors = signal<DoctorDTO[]>([]);
  currentPage = signal<number>(1);
  pageSize = signal<number>(10);
  totalPages = signal<number>(0);  
  errorMessage = signal<string>('');
  showDeleted = signal<boolean>(false);

  constructor(
    private doctorService: DoctorService,
    private router: Router,
    private route: ActivatedRoute    
  ) { }

  ngOnInit(): void {
    this.showDeleted.set(this.route.snapshot.queryParamMap.get('deleted') === 'true');
    this.loadDoctors();    
  }

  onDoctorSelected(id: number): void {
    this.router.navigate(['/doctors', id]);
  }

  onCreate(): void{
    this.router.navigate(['/doctors/create']);
  }

  loadDoctors(): void {
    this.doctorService.getByPage(this.currentPage(), this.pageSize()).subscribe({
      next: (response) => {
        console.log(response);
        this.doctors.set(response.data);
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
    this.loadDoctors();
  }

}
