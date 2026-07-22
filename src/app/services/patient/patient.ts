import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreatePatientDTO, PatientDTO, UpdatePatientDTO } from '../../models/patient/patient.model';
import { PaginationResponseDTO } from '../../models/shared/pagination.model';

@Injectable({
    providedIn: 'root'
})
export class PatientService {
    private apiUrl = `${environment.apiUrl}/patient`;

    constructor(private http: HttpClient){
    }

    getByPage(pageNumber: number, pageSize: number): Observable<PaginationResponseDTO<PatientDTO>>{
        const params = new HttpParams()
        .set('pageNumber', pageNumber)
        .set('pageSize', pageSize);
        
        return this.http.get<PaginationResponseDTO<PatientDTO>>(this.apiUrl,{
            params
        });
    }

    getAll(): Observable<PatientDTO[]>{
        return this.http.get<PatientDTO[]>(`${this.apiUrl}/all`);
    }

    getAllActive(): Observable<PatientDTO[]>{
        return this.http.get<PatientDTO[]>(`${this.apiUrl}/active`)       
    }

    getById(id: number): Observable<PatientDTO>{
        return this.http.get<PatientDTO>(`${this.apiUrl}/${id}`);
    }

    create(dto: CreatePatientDTO): Observable<PatientDTO>{
        return this.http.post<PatientDTO>(this.apiUrl, dto);
    }

    update(id: number, dto: UpdatePatientDTO): Observable<PatientDTO>{
        return this.http.put<PatientDTO>(`${this.apiUrl}/${id}`, dto);
    }

    delete(id: number): Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${id}`);        
    }

}
