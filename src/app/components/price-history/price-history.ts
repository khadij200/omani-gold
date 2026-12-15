import { Component, inject } from '@angular/core';
import { Language } from '../../services/language';
import { GoldPrice } from '../../services/gold-price';
import { DecimalPipe, DatePipe  } from '@angular/common';
@Component({
  selector: 'app-price-history',
  imports: [DecimalPipe,DatePipe],
  templateUrl: './price-history.html',
  styleUrl: './price-history.css',
})
export class PriceHistory {
  private goldPriceService = inject(GoldPrice);
  language = inject(Language);

  priceHistory: {
    karat: string;
    price: number;
    date: string;
 }[] = [];
  currentPage = 1;
  readonly pageSize = 10;
  selectedKarat = 'all';
  isLoading = true;
  hasError = false;

  loadHistory() {
    this.isLoading = true;
    this.hasError = false;
    this.currentPage = 1;

    this.goldPriceService.getGoldPriceHistory().subscribe({
      next: data => {
        this.priceHistory = data;
        this.isLoading = false;
      },
      error: () => {
        this.priceHistory = [];
        this.hasError = true;
        this.isLoading = false;
      }
    });
  }
  ngOnInit() {
  this.loadHistory();
  }

  get filteredHistory() {
    if (this.selectedKarat === 'all') {
      return this.priceHistory;
    }

    return this.priceHistory.filter(
      item => item.karat === this.selectedKarat
    );
  }

  get paginatedHistory() {
    const start = (this.currentPage - 1) * this.pageSize;

    return this.filteredHistory.slice(start, start + this.pageSize);
  }
  get totalPages() {
  return Math.max(
    1,
    Math.ceil(this.filteredHistory.length / this.pageSize)
  );
}
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
  changeKarat(value: string) {
  this.selectedKarat = value;
  this.currentPage = 1;
}
}
