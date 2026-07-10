import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DoctorDTO, CreateDoctorDTO, UpdateDoctorDTO  } from '../../models/doctor/doctor.model';
import { PaginationResponseDTO } from '../../models/shared/pagination.model';
import { HttpParams } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})

export class DoctorService {
    private apiUrl = `${environment.apiUrl}/doctor`;

    constructor(private http: HttpClient) {

    }

    getByPage(pageNumber: number, pageSize: number): Observable<PaginationResponseDTO<DoctorDTO>>{
        const params = new HttpParams()
        .set('pageNumber', pageNumber)
        .set('pageSize', pageSize);

        return this.http.get<PaginationResponseDTO<DoctorDTO>>(this.apiUrl, {
            params: params
        });
    }

    getAll(): Observable<DoctorDTO[]> {
        return this.http.get<DoctorDTO[]>(`${this.apiUrl}/all`);
    }

    getAllActive(): Observable<DoctorDTO[]>{
        return this.http.get<DoctorDTO[]>(`${this.apiUrl}/active`);
    }

    getById(id: number): Observable<DoctorDTO> {
        return this.http.get<DoctorDTO>(`${this.apiUrl}/${id}`);
    }

    create(dto: CreateDoctorDTO): Observable<DoctorDTO>{
        return this.http.post<DoctorDTO>(this.apiUrl ,dto);
    }

    update(id: number, dto: UpdateDoctorDTO): Observable<DoctorDTO>{
        return this.http.put<DoctorDTO>(`${this.apiUrl}/${id}`, dto);
    }

    delete(id: number): Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

}
