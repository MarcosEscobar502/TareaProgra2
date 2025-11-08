import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'jwt_token';
  private studentKey = 'student_info';
  private _isAuth$ = new BehaviorSubject<boolean>(!!localStorage.getItem(this.tokenKey));
  isAuthenticated$ = this._isAuth$.asObservable();

  constructor(private http: HttpClient) {}

  // body exacto para tu backend
  login(body: { correo: string; contrasena: string }): Observable<any> {
    return this.http.post<any>(`${environment.apiBaseUrl}/auth/login`, body).pipe(
      tap((res: any) => {
        // ajusta el nombre del token si tu backend usa otro (accessToken/jwt/id_token)
        const token = res?.token || res?.accessToken || res?.jwt || res?.id_token || res?.data?.token;
        if (!token) throw new Error('Token no recibido del backend');
        localStorage.setItem(this.tokenKey, token);

        // si tu backend devuelve el usuario/estudiante, guárdalo
        const student = res?.student || res?.user || res?.data?.user || null;
        if (student) localStorage.setItem(this.studentKey, JSON.stringify(student));

        this._isAuth$.next(true);
      })
    );
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.studentKey);
    this._isAuth$.next(false);
  }

  get token()   { return localStorage.getItem(this.tokenKey); }
  get student() { const s = localStorage.getItem(this.studentKey); return s ? JSON.parse(s) : null; }
}
