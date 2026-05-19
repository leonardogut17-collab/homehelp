import { Injectable } from '@angular/core';

export interface WorkerModel {
  id: number;
  name: string;
  profession: string;
  rating: number;
  jobs: number;
  description: string;
  location: string;
  price: number;
  avatar: string;
}

@Injectable({
  providedIn: 'root'
})
export class WorkerService {

  private workers: WorkerModel[] = [
    {
      id: 1,
      name: 'Elena Rodriguez',
      profession: 'Professional Cleaner',
      rating: 5.0,
      jobs: 200,
      description: 'Expert in deep cleaning, organization and home care.',
      location: 'Bogotá, Colombia',
      price: 50000,
      avatar: 'E'
    },
    {
      id: 2,
      name: 'Carlos Pérez',
      profession: 'Plumber',
      rating: 4.8,
      jobs: 150,
      description: 'Specialist in pipe repairs, installations and leaks.',
      location: 'Bogotá, Colombia',
      price: 80000,
      avatar: 'C'
    },
    {
      id: 3,
      name: 'María López',
      profession: 'Electrician',
      rating: 4.9,
      jobs: 180,
      description: 'Expert in electrical installations and repairs.',
      location: 'Bogotá, Colombia',
      price: 70000,
      avatar: 'M'
    }
  ];

  getWorkers(): WorkerModel[] {
    return this.workers;
  }

  getWorkerById(id: number): WorkerModel | undefined {
    return this.workers.find(w => w.id === id);
  }
}