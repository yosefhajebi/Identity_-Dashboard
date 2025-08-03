import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { createUserDto, User } from '../models/user.interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = '/api/users';

  constructor(private http: HttpClient) {}

  // دریافت لیست کاربران
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  // دریافت کاربر خاص با جزئیات
  getUser(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }
  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/users/${id}`);
  }

  // ساخت کاربر جدید
  createUser(user: Partial<createUserDto>): Observable<any> {
    return this.http.post<User>(this.apiUrl, user);
  }

  // ویرایش کاربر
  updateUser(id: number, user: Partial<createUserDto>): Observable<any> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user);
  }

  // حذف کاربر
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
