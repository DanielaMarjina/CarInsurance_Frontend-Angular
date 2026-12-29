import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CarService } from './services/car.service';
import { Car } from './models/car';

@Component({
  selector: 'app-cars',
  imports: [],
  templateUrl: './cars.html',
  styleUrl: './cars.scss',
})
export class Cars implements OnInit {
  cars: Car[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private service: CarService,
    private cdr: ChangeDetectorRef,
  ) {}
  ngOnInit(): void {
    this.loadCars();
  }

  loadCars(): void {
    this.loading = true;
    this.errorMessage = '';

    this.service.getCars().subscribe({
      next: (response) => {
        this.cars = response.content;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.errorMessage = 'Could not load cars. Please try again.';
        console.error('Failed to load cars: ', error);
        this.loading = false;
        this.cdr.markForCheck();
      },
    });
  }
}
