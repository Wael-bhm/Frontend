import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

declare global {
  interface Window {
    __env?: { apiUrl?: string };
  }
}

export interface User {
  id?: number;
  name: string;
  email: string;
  created_at?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Read API base from runtime env (public/env.js) so the same build
  // can be deployed against any ALB DNS without rebuilding.
  private apiBase = (window.__env && window.__env.apiUrl) || 'http://localhost:3000';
  private apiUrl = `${this.apiBase}/api/users`;

  constructor(private http: HttpClient) { }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  addUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  updateUser(user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${user.id}`, user);
  }

  deleteUser(id: number | undefined): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
