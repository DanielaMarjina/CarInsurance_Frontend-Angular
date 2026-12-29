import { Car } from './car';

export interface CarPage {
  content: Car[];
  page: {
    size: number;
    number: number;
    totalElements: number;
    totalPages: number;
  };
}
