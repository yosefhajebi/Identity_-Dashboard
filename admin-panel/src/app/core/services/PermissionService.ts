import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { Permission } from './../models/permission.interface'

@Injectable({
  providedIn: 'root'
})
export class PermissionService {
  private apiUrl = '/api/permissions';

  constructor(private http: HttpClient) {}

  getPermissions(): Observable<Permission[]> {

    return this.http.get<Permission[]>(this.apiUrl);
  }

  addPermission(name: string): Observable<any> {
    return this.http.post(this.apiUrl, { name });
  }

  deletePermission(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
