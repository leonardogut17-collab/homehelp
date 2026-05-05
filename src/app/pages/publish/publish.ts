import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';
import { Footer } from '../../shared/footer/footer';

@Component({
  selector: 'app-publish',
  imports: [RouterLink, NgFor, Footer],
  templateUrl: './publish.html',
  styleUrl: './publish.css'
})
export class Publish {
  profile = {
    name: 'Elena Rodriguez',
    title: 'Professional Home Cleaner',
    location: 'Miami, Florida',
    rating: '4.9',
    jobs: '200+',
    avatar: 'E',
    bio: 'Experienced and reliable home cleaning professional with over 8 years of experience. Specialized in deep cleaning, organization and eco-friendly products.',
    languages: ['English', 'Spanish'],
    certifications: ['Background Checked', 'ID Verified', 'Insured']
  };

  services = [
    { name: 'Deep Cleaning', price: '$35/hr' },
    { name: 'Home Organization', price: '$45/hr' },
    { name: 'Laundry', price: '$25/hr' }
  ];

  completeness = 85;

  checklist = [
    { label: 'Profile Photo', done: true },
    { label: 'Services Selected', done: true },
    { label: 'Schedule Set', done: true },
    { label: 'ID Verified', done: false },
    { label: 'Bio Added', done: true }
  ];
}
