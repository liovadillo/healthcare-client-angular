import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreatePatientDTO, PatientDTO, UpdatePatientDTO } from '../../models/patient/patient.model';

@Injectable({
    providedIn: 'root'
})
export class PatientService {
    private apiUrl = `${environment.apiUrl}/patient`;

    constructor(private http: HttpClient){
    }

    getAll(): Observable<PatientDTO[]>{
        return this.http.get<PatientDTO[]>(this.apiUrl);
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
