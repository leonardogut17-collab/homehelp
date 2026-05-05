import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';
import { Footer } from '../../shared/footer/footer';

@Component({
  selector: 'app-home',
  imports: [RouterLink, NgFor, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  services = [
    { icon: 'C', name: 'Cleaning', description: 'Professional home cleaning services', workers: '240+ workers' },
    { icon: 'P', name: 'Plumbing', description: 'Expert plumbing repairs and installation', workers: '180+ workers' },
    { icon: 'O', name: 'Home Organization', description: 'Declutter and organize your space', workers: '120+ workers' },
    { icon: 'L', name: 'Laundry', description: 'Washing, drying and folding services', workers: '95+ workers' }
  ];

  stats = [
    { value: '10K+', label: 'Active Workers' },
    { value: '50K+', label: 'Happy Clients' },
    { value: '4.9', label: 'Average Rating' },
    { value: '98%', label: 'Satisfaction Rate' }
  ];
}
