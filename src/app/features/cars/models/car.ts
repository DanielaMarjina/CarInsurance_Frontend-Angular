export interface Car {
  id: string;
  vin: string;
  make: string;
  model: string;
  yearOfManufacture: number;
  category: string;
  cc: number;
  power: number;
  owner: Owner;
}

export interface Owner {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}
