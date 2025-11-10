import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface DoraMetrics {
  period: string;
  deploymentFrequency: number;
  leadTimeForChangesHours: number;
  meanTimeToRecoveryHours: number;
  changeFailureRatePercent: number;
}

export interface PullRequestMetric {
  repository: string;
  merged: number;
  open: number;
  averageTimeToMergeHours: number;
  reviewCoveragePercent: number;
}

@Injectable({ providedIn: 'root' })
export class MetricsService {
  private readonly baseUrl = 'http://localhost:4300/metrics';

  constructor(private readonly http: HttpClient) {}

  getDora(): Observable<DoraMetrics> {
    return this.http.get<DoraMetrics>(`${this.baseUrl}/dora`).pipe(
      catchError((error: unknown) => {
        console.warn('MetricsService fallback: DORA metrics', error);
        return of(mockDoraMetrics);
      })
    );
  }

  getPullRequestMetrics(): Observable<PullRequestMetric[]> {
    return this.http.get<PullRequestMetric[]>(`${this.baseUrl}/prs`).pipe(
      catchError((error: unknown) => {
        console.warn('MetricsService fallback: PR metrics', error);
        return of(mockPullRequestMetrics);
      })
    );
  }
}

const mockDoraMetrics: DoraMetrics = {
  period: 'Oct 2025',
  deploymentFrequency: 42,
  leadTimeForChangesHours: 18,
  meanTimeToRecoveryHours: 3,
  changeFailureRatePercent: 6
};

const mockPullRequestMetrics: PullRequestMetric[] = [
  {
    repository: 'bank-lite-frontend',
    merged: 18,
    open: 2,
    averageTimeToMergeHours: 26,
    reviewCoveragePercent: 92
  },
  {
    repository: 'bank-lite-server',
    merged: 11,
    open: 1,
    averageTimeToMergeHours: 21,
    reviewCoveragePercent: 88
  },
  {
    repository: 'infrastructure',
    merged: 9,
    open: 3,
    averageTimeToMergeHours: 31,
    reviewCoveragePercent: 84
  }
];
