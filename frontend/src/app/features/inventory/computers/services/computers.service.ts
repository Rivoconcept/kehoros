import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { Computer } from '../models/computer.model';

@Injectable({ providedIn: 'root' })
export class ComputersService {
    private readonly apiUrl = `${environment.apiUrl}/inventory/computer`;

    constructor(private readonly http: HttpClient) {}

    getAll(): Observable<Computer[]> {
        return this.http.get<Computer[]>(this.apiUrl);
    }

    delete(label: string): Observable<Computer> {
        return this.http.delete<Computer>(`${this.apiUrl}/${encodeURIComponent(label)}`);
    }
}
