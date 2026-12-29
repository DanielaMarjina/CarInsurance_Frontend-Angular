import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CarPage } from '../models/car-page';

@Injectable({ providedIn: 'root' })
export class CarService {
  private apiUrl = 'http://localhost:8080/cars';

  constructor(private http: HttpClient) {}

  getCars(page: number = 0, size: number = 10): Observable<CarPage> {
    return this.http.get<CarPage>(this.apiUrl, {
      params: {
        page,
        size,
        sort: 'make,asc',
      },
    });
  }
}
