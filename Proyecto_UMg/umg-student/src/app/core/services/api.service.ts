import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface Course {
  id: number;
  code: string;
  name: string;
  section: string;
  professor: string;
  credits: number;
}

export interface GradeEntry {
  id: number;
  evaluation: string;
  score: number;
  weight: number;
  date: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiBaseUrl;
  constructor(private http: HttpClient) {}

  getMyCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.base}/students/me/courses`);
  }

  getCourseGrades(courseId: number): Observable<GradeEntry[]> {
    return this.http.get<GradeEntry[]>(`${this.base}/students/me/courses/${courseId}/grades`);
  }

  getTranscript(): Observable<any> {
    return this.http.get<any>(`${this.base}/students/me/transcript`);
  }
}
