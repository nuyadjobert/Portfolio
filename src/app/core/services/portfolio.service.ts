import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environments';

@Injectable({ providedIn: 'root' })
export class PortfolioService {

private api = environment.apiUrl + '/api/portfolio';
  constructor(private http: HttpClient) {}

  getHero(): Observable<any> {
    return this.http.get(`${this.api}/hero`);
  }

  getSkills(): Observable<any> {
    return this.http.get(`${this.api}/skills`);
  }

  getProjects(): Observable<any> {
    return this.http.get(`${this.api}/projects`);
  }

  getExperience(): Observable<any> {
    return this.http.get(`${this.api}/experience`);
  }

  getEducation(): Observable<any> {
    return this.http.get(`${this.api}/education`);
  }

  getBlog(): Observable<any> {
    return this.http.get(`${this.api}/blog`);
  }

  sendContact(data: any): Observable<any> {
    return this.http.post(`${this.api}/contact`, data);
  }
}