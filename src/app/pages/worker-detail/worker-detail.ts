import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WorkerService, WorkerModel } from '../../services/worker';

@Component({
  selector: 'app-worker-detail',
  templateUrl: './worker-detail.html',
  styleUrl: './worker-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink]
})
export class WorkerDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private workerService = inject(WorkerService);

  worker: WorkerModel | undefined;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.worker = this.workerService.getWorkerById(id);
  }
}