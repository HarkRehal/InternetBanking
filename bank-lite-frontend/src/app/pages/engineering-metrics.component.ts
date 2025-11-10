import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ChartConfiguration } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import { Subject, takeUntil } from 'rxjs';
import { DoraMetrics, MetricsService, PullRequestMetric } from '../services/metrics.service';

@Component({
  selector: 'app-engineering-metrics',
  standalone: true,
  imports: [CommonModule, RouterModule, NgChartsModule],
  template: `
    <div class="metrics-page">
      <header class="metrics-header">
        <div class="header-text">
          <h1>Engineering Metrics</h1>
          <p>Connect deployment, reliability, and PR activity to your delivery outcomes.</p>
        </div>
        <a routerLink="/dashboard" class="back-link">← Back to dashboard</a>
      </header>

      <section class="dora-summary" *ngIf="doraMetrics as dora">
        <article class="metric-card">
          <h2>Deployment Frequency</h2>
          <p class="value">{{ dora.deploymentFrequency }}</p>
          <p class="hint">deploys in {{ dora.period }}</p>
        </article>
        <article class="metric-card">
          <h2>Lead Time</h2>
          <p class="value">{{ dora.leadTimeForChangesHours }}h</p>
          <p class="hint">median hours from commit to prod</p>
        </article>
        <article class="metric-card">
          <h2>MTTR</h2>
          <p class="value">{{ dora.meanTimeToRecoveryHours }}h</p>
          <p class="hint">median incident recovery time</p>
        </article>
        <article class="metric-card">
          <h2>Change Failure Rate</h2>
          <p class="value">{{ dora.changeFailureRatePercent }}%</p>
          <p class="hint">failed deployments this period</p>
        </article>
      </section>

      <section class="chart-card">
        <h2>DORA Overview</h2>
        <canvas baseChart [type]="'bar'" [options]="doraChartOptions" [data]="doraChartData"></canvas>
      </section>

      <section class="chart-card" *ngIf="pullRequestMetrics.length">
        <h2>Pull Request Throughput</h2>
        <canvas baseChart [type]="'line'" [options]="prChartOptions" [data]="prChartData"></canvas>

        <table class="pr-table">
          <thead>
            <tr>
              <th>Repository</th>
              <th>Merged</th>
              <th>Open</th>
              <th>Avg Merge Time (hrs)</th>
              <th>Review Coverage</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let pr of pullRequestMetrics">
              <td>{{ pr.repository }}</td>
              <td>{{ pr.merged }}</td>
              <td>{{ pr.open }}</td>
              <td>{{ pr.averageTimeToMergeHours }}</td>
              <td>{{ pr.reviewCoveragePercent }}%</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  `,
  styles: [
    `
      .metrics-page {
        padding: 2rem;
        display: flex;
        flex-direction: column;
        gap: 2rem;
        background: var(--metrics-bg, #f8f9fc);
        min-height: 100vh;
      }

      .metrics-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-wrap: wrap;
        gap: 1rem;
      }

      .metrics-header h1 {
        margin: 0;
        font-size: 2.25rem;
      }

      .metrics-header p {
        margin: 0.25rem 0 0;
        color: #495057;
      }

      .back-link {
        color: #1c7ed6;
        text-decoration: none;
        font-weight: 500;
      }

      .back-link:hover {
        text-decoration: underline;
      }

      .dora-summary {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 1rem;
      }

      .metric-card {
        background: white;
        padding: 1.5rem;
        border-radius: 12px;
        box-shadow: 0 12px 28px rgba(15, 23, 42, 0.1);
      }

      .metric-card h2 {
        margin: 0;
        font-size: 1rem;
        color: #495057;
      }

      .metric-card .value {
        margin: 0.75rem 0 0;
        font-size: 2rem;
        font-weight: 600;
        color: #212529;
      }

      .metric-card .hint {
        margin: 0.25rem 0 0;
        color: #868e96;
      }

      .chart-card {
        background: white;
        padding: 1.5rem;
        border-radius: 12px;
        box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      canvas {
        max-width: 100%;
      }

      .pr-table {
        width: 100%;
        border-collapse: collapse;
      }

      .pr-table th,
      .pr-table td {
        text-align: left;
        padding: 0.75rem;
        border-bottom: 1px solid #e9ecef;
      }

      .pr-table tbody tr:hover {
        background: #f1f3f5;
      }

      @media (max-width: 768px) {
        .metrics-page {
          padding: 1.25rem;
        }

        .metrics-header h1 {
          font-size: 1.75rem;
        }
      }
    `
  ]
})
export class EngineeringMetricsComponent implements OnInit, OnDestroy {
  doraMetrics: DoraMetrics | null = null;
  pullRequestMetrics: PullRequestMetric[] = [];

  doraChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Deploys', 'Lead Time (hrs)', 'MTTR (hrs)', 'Failure Rate %'],
    datasets: [
      {
        label: 'DORA Metrics',
        data: [0, 0, 0, 0],
        backgroundColor: ['#1c7ed6', '#74c0fc', '#4dabf7', '#a5d8ff'],
        borderRadius: 8
      }
    ]
  };

  doraChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      legend: { display: true, position: 'bottom' }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  prChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        label: 'Avg Merge Time (hrs)',
        data: [],
        borderColor: '#12b886',
        backgroundColor: 'rgba(18, 184, 134, 0.35)',
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#0ca678'
      }
    ]
  };

  prChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    plugins: {
      legend: { display: true, position: 'bottom' }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  private readonly destroy$ = new Subject<void>();

  constructor(private readonly metricsService: MetricsService) {}

  ngOnInit(): void {
    this.loadMetrics();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadMetrics(): void {
    this.metricsService
      .getDora()
      .pipe(takeUntil(this.destroy$))
      .subscribe((metrics: DoraMetrics) => {
        this.doraMetrics = metrics;
        this.updateDoraChart();
      });

    this.metricsService
      .getPullRequestMetrics()
      .pipe(takeUntil(this.destroy$))
      .subscribe((metrics: PullRequestMetric[]) => {
        this.pullRequestMetrics = metrics;
        this.updatePrChart();
      });
  }

  private updateDoraChart(): void {
    if (!this.doraMetrics) {
      return;
    }

    this.doraChartData = {
      ...this.doraChartData,
      datasets: [
        {
          ...this.doraChartData.datasets[0],
          data: [
            this.doraMetrics.deploymentFrequency,
            this.doraMetrics.leadTimeForChangesHours,
            this.doraMetrics.meanTimeToRecoveryHours,
            this.doraMetrics.changeFailureRatePercent
          ]
        }
      ]
    };
  }

  private updatePrChart(): void {
    if (!this.pullRequestMetrics.length) {
      return;
    }

    this.prChartData = {
      ...this.prChartData,
      labels: this.pullRequestMetrics.map((metric) => metric.repository),
      datasets: [
        {
          ...this.prChartData.datasets[0],
          data: this.pullRequestMetrics.map((metric) => metric.averageTimeToMergeHours)
        }
      ]
    };
  }
}
