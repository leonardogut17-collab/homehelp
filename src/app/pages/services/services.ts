import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Footer } from '../../shared/footer/footer';

interface ServiceItem {
  id: number;
  name: string;
  icon: string;
  experience: string;
  price: string;
  selected: boolean;
}

@Component({
  selector: 'app-services',
  templateUrl: './services.html',
  styleUrl: './services.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Footer]
})
export class Services {
  services: ServiceItem[] = [
    { id: 1, name: 'Cleaning', icon: '🧹', experience: '2 years', price: '$50/hr', selected: false },
    { id: 2, name: 'Plumbing', icon: '🔧', experience: '3 years', price: '$80/hr', selected: false },
    { id: 3, name: 'Electrician', icon: '⚡', experience: '4 years', price: '$70/hr', selected: false },
    { id: 4, name: 'Painting', icon: '🎨', experience: '1 year', price: '$45/hr', selected: false },
  ];

  get selectedCount(): number {
    return this.services.filter(s => s.selected).length;
  }

  toggleService(id: number): void {
    const service = this.services.find(s => s.id === id);
    if (service) service.selected = !service.selected;
  }
}