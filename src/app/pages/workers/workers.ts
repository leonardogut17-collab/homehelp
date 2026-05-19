import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkerService, WorkerModel } from '../../services/worker';

@Component({
  selector: 'app-workers',
  templateUrl: './workers.html',
  styleUrl: './workers.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink]
})
export class Workers implements OnInit {
  private workerService = inject(WorkerService);
  workers: WorkerModel[] = [];

  ngOnInit(): void {
    this.workers = this.workerService.getWorkers();
  }
}