import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor, NgClass } from '@angular/common';
import { Footer } from '../../shared/footer/footer';

@Component({
  selector: 'app-schedule',
  imports: [RouterLink, NgFor, NgClass, Footer],
  templateUrl: './schedule.html',
  styleUrl: './schedule.css'
})
export class Schedule {
  days = [
    { name: 'Mon', selected: true },
    { name: 'Tue', selected: true },
    { name: 'Wed', selected: true },
    { name: 'Thu', selected: true },
    { name: 'Fri', selected: true },
    { name: 'Sat', selected: false },
    { name: 'Sun', selected: false }
  ];

  options = [
    { icon: 'F', name: 'Flexible Schedule', description: 'Set your own available hours', selected: true },
    { icon: 'I', name: 'Instant Booking', description: 'Clients can book you immediately', selected: false }
  ];

  toggleDay(day: any) { day.selected = !day.selected; }

  toggleOption(option: any) {
    this.options.forEach(o => o.selected = false);
    option.selected = true;
  }
}
