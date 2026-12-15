import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { Language } from '../../services/language';
import { GoldPrice } from '../../services/gold-price';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, Chart, registerables } from 'chart.js';

Chart.register(...registerables);
@Component({
  selector: 'app-price-trend',
  imports: [BaseChartDirective],
  templateUrl: './price-trend.html',
  styleUrl: './price-trend.css',
})
export class PriceTrend implements OnInit, OnDestroy {
  private goldPriceService = inject(GoldPrice);
  priceHistory: {
    karat: string;
    price: number;
    date: string;
  }[] = [];
  selectedKarat = '21K';
  isLoading = true;
  hasError = false;

  language = inject(Language);

  lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: '',
        borderColor: '#d97706',
        backgroundColor: '#fef3c7',
        tension: 0.3,
        fill: true
      }
    ]
  };
  lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: '#fef3c7'
        }
      }
    },


    scales: {
      x: {
        ticks: {
          color: '#cbd5e1',
          autoSkip: true,
          maxTicksLimit: 8,
          maxRotation: 0,
          minRotation: 0
        },
        grid: {
          color: 'rgba(148, 163, 184, 0.12)'
        }
      },

      y: {
        ticks: {
          color: '#cbd5e1'
        },
        grid: {
          color: 'rgba(148, 163, 184, 0.12)'
        }
      }
    }
  };
  loadHistory() {
    this.isLoading = true;
    this.hasError = false;

    this.goldPriceService.getGoldPriceHistory().subscribe({
      next: data => {
        this.priceHistory = data;
        this.updateChartData();
        this.isLoading = false;
      },
      error: () => {
        this.priceHistory = [];
        this.updateChartData();
        this.hasError = true;
        this.isLoading = false;
      }
    });
  }
  updateChartData() {
    const filtered = this.priceHistory
      .filter(item => item.karat === this.selectedKarat)
      .sort((a, b) =>
        new Date(a.date).getTime() -
        new Date(b.date).getTime()
      );

    this.lineChartData = {
      labels: filtered.map(item => {
        const date = new Date(item.date);
        return `${date.getDate()}/${date.getMonth() + 1}`;
      }),

      datasets: [
        {
          ...this.lineChartData.datasets[0],
          data: filtered.map(item => item.price),
          label: this.language.currentLanguage() === 'ar'
            ? `سعر الذهب عيار ${this.selectedKarat}`
            : `${this.selectedKarat} Gold Price`
        }
      ]
    };
  }

  changeKarat(value: string) {
    this.selectedKarat = value;
    this.updateChartData();
  }
  ngOnInit() {
    this.loadHistory();
    window.addEventListener('themeChanged', this.updateChartTheme);
    this.updateChartTheme();
    window.addEventListener('languageChanged', this.updateChartLanguage);
  }

  ngOnDestroy() {
    window.removeEventListener('themeChanged', this.updateChartTheme);
    window.removeEventListener('languageChanged', this.updateChartLanguage);
  }

  updateChartTheme = () => {
    const isDark = document.documentElement.classList.contains('dark');

    const textColor = isDark ? '#cbd5e1' : '#475569';
    const legendColor = isDark ? '#fef3c7' : '#92400e';

    const gridColor = isDark
      ? 'rgba(148, 163, 184, 0.12)'
      : 'rgba(148, 163, 184, 0.18)';

    this.lineChartOptions = {
      ...this.lineChartOptions,

      plugins: {
        legend: {
          labels: {
            color: legendColor
          }
        }
      },

      scales: {
        x: {
          ticks: {
            color: textColor,
            autoSkip: true,
            maxTicksLimit: 8,
            maxRotation: 0,
            minRotation: 0
          },
          grid: {
            color: gridColor
          }
        },

        y: {
          ticks: {
            color: textColor
          },
          grid: {
            color: gridColor
          }
        }
      }
    };
  };
  updateChartLanguage = () => {
    this.updateChartData();
  };
}

