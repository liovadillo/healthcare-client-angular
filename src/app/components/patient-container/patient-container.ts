import { Component, OnInit, signal  } from '@angular/core';
import { PatientService } from '../../services/patient/patient';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientDTO } from '../../models/patient/patient.model';
import { CommonModule } from '@angular/common';
import { PatientList } from '../patient-list/patient-list';
import { Pagination } from '../common/pagination/pagination';

@Component({
  selector: 'app-patient-container',
  imports: [CommonModule, PatientList,Pagination],
  templateUrl: './patient-container.html',
  styleUrl: './patient-container.css',
})
export class PatientContainer implements OnInit {

  patients = signal<PatientDTO[]>([]);
  errorMessage = signal<string>('');
  showDeleted = signal<boolean>(false);
  totalPages = signal<number>(0);
  currentPage = signal<number>(1);
  pageSize = signal<number>(10);

  constructor(
    private patientService: PatientService,
    private router: Router,
    private route: ActivatedRoute,  
  ) { }

  ngOnInit(): void {
    this.showDeleted.set(this.route.snapshot.queryParamMap.get('deleted') === 'true');
    this.loadPatients();
  }

  onPatientSelected(id:number): void{
    this.router.navigate(['/patients', id]);
  }

  onCreate(): void{
    this.router.navigate(['/patients/create']);
  }

  loadPatients(): void {
    this.patientService.getByPage(this.currentPage(), this.pageSize())
      .subscribe({
        next:(response) => {
          this.patients.set(response.data);
          this.totalPages.set(response.totalPages);
        },
        error:(err) =>{
          this.errorMessage.set(err.error.message);
        }
      });
  }

  onPageChanged(page: number): void {
    this.currentPage.set(page);
    this.loadPatients();
  }

}
