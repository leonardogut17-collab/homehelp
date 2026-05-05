import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor, NgClass, NgIf } from '@angular/common';
import { Footer } from '../../shared/footer/footer';

@Component({
  selector: 'app-services',
  imports: [RouterLink, NgFor, NgClass, NgIf, Footer],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services {
  services = [
    { id: 1, icon: 'C', name: 'Deep Cleaning', price: '$35/hr', experience: '8 years Experience', selected: true },
    { id: 2, icon: 'O', name: 'Home Organization', price: '$45/hr', experience: '5 years Experience', selected: false },
    { id: 3, icon: 'L', name: 'Laundry', price: '$25/hr', experience: '6 years Experience', selected: false },
    { id: 4, icon: 'P', name: 'Plumbing', price: '$55/hr', experience: '10 years Experience', selected: false },
    { id: 5, icon: 'G', name: 'Gardening', price: '$30/hr', experience: '4 years Experience', selected: false },
    { id: 6, icon: 'W', name: 'Window Cleaning', price: '$28/hr', experience: '3 years Experience', selected: false }
  ];

  toggleService(id: number) {
    const service = this.services.find(s => s.id === id);
    if (service) service.selected = !service.selected;
  }

  get selectedCount() {
    return this.services.filter(s => s.selected).length;
  }
}
