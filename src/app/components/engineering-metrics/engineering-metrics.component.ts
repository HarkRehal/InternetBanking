import { Component, OnDestroy, OnInit, QueryList, ViewChildren } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { Subject, takeUntil } from 'rxjs';
import { DoraMetrics, MetricsService, PullRequestMetric } from '../../services/metrics.service';

@Component({
  selector: 'app-engineering-metrics',
  templateUrl: './engineering-metrics.component.html',
  styleUrls: ['./engineering-metrics.component.css']
})
export class EngineeringMetricsComponent implements OnInit, OnDestroy {
  @ViewChildren(BaseChartDirective) charts?: QueryList<BaseChartDirective>;

  doraMetrics?: DoraMetrics;
  pullRequestMetrics: PullRequestMetric[] = [];

  doraChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Deploys', 'Lead Time (hrs)', 'MTTR (hrs)', 'Failure Rate %'],
    datasets: [
      {
        label: 'DORA',
        data: [0, 0, 0, 0],
        backgroundColor: ['#4c6ef5', '#74c0fc', '#748ffc', '#91a7ff'],
        borderRadius: 6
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
        label: 'Average Time to Merge (hrs)',
        data: [],
        borderColor: '#12b886',
        backgroundColor: 'rgba(18, 184, 134, 0.4)',
        fill: true,
        tension: 0.3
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
      .getPRs()
      .pipe(takeUntil(this.destroy$))
      .subscribe((prMetrics: PullRequestMetric[]) => {
        this.pullRequestMetrics = prMetrics;
        this.updatePrChart();
      });
  }

  private updateDoraChart(): void {
    if (!this.doraMetrics) {
      return;
    }

    this.doraChartData.datasets[0].data = [
      this.doraMetrics.deploymentFrequency,
      this.doraMetrics.leadTimeForChangesHours,
      this.doraMetrics.meanTimeToRecoveryHours,
      this.doraMetrics.changeFailureRatePercent
    ];

    this.refreshCharts();
  }

  private updatePrChart(): void {
    if (!this.pullRequestMetrics.length) {
      return;
    }

    this.prChartData.labels = this.pullRequestMetrics.map(pr => pr.repository);
    this.prChartData.datasets[0].data = this.pullRequestMetrics.map(pr => pr.averageTimeToMergeHours);

    this.refreshCharts();
  }

  private refreshCharts(): void {
  this.charts?.forEach((chart: BaseChartDirective) => chart.update());
  }
}
