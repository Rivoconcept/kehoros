import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  Collaborator,
  CreateCollaboratorPayload,
  UpdateCollaboratorPayload,
} from '../models/collaborator.model';

@Injectable({ providedIn: 'root' })
export class CollaboratorsService {
  private readonly apiUrl = `${environment.apiUrl}/collaborators`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Collaborator[]> {
    return this.http.get<Collaborator[]>(this.apiUrl);
  }

  getByMatricule(matricule: string): Observable<Collaborator> {
    return this.http.get<Collaborator>(`${this.apiUrl}/${encodeURIComponent(matricule)}`);
  }

  create(payload: CreateCollaboratorPayload): Observable<Collaborator> {
    return this.http.post<Collaborator>(this.apiUrl, payload);
  }

  update(matricule: string, payload: UpdateCollaboratorPayload): Observable<Collaborator> {
    return this.http.patch<Collaborator>(`${this.apiUrl}/${encodeURIComponent(matricule)}`, payload);
  }

  delete(matricule: string): Observable<Collaborator> {
    return this.http.delete<Collaborator>(`${this.apiUrl}/${encodeURIComponent(matricule)}`);
  }
}
