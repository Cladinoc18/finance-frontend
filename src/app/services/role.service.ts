import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Role, CreateRoleDto } from '../models/interfaces';

@Injectable({ providedIn: 'root' })
export class RoleService {
  private readonly apiUrl = 'http://localhost:3000/api/v1/roles';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Role[]> {
    return this.http.get<Role[]>(this.apiUrl);
  }

  getById(id: string): Observable<Role> {
    return this.http.get<Role>(`${this.apiUrl}/${id}`);
  }

  getPermissions(): Observable<{ grouped: Record<string, string[]>; all: string[] }> {
    return this.http.get<{ grouped: Record<string, string[]>; all: string[] }>(`${this.apiUrl}/permissions`);
  }

  create(dto: CreateRoleDto): Observable<Role> {
    return this.http.post<Role>(this.apiUrl, dto);
  }

  update(id: string, dto: Partial<CreateRoleDto>): Observable<Role> {
    return this.http.patch<Role>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
