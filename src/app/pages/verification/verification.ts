import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor, NgClass } from '@angular/common';
import { Footer } from '../../shared/footer/footer';

@Component({
  selector: 'app-verification',
  imports: [RouterLink, NgFor, NgClass, Footer],
  templateUrl: './verification.html',
  styleUrl: './verification.css'
})
export class Verification {
  requirements = [
    { text: 'Government issued ID', done: true },
    { text: 'Clear photo of both sides', done: true },
    { text: 'Face must be clearly visible', done: false },
    { text: 'Document must not be expired', done: false }
  ];

  frontUploaded = false;
  backUploaded = false;

  uploadFront() { this.frontUploaded = true; }
  uploadBack() { this.backUploaded = true; }
}
