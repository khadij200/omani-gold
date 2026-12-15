import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class GoldPrice {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5295/api/goldprices';
  goldPrices: { karat: string; price: number }[] = [];
  getGoldPrices(){
    return this.http.get<{ karat: string; price: number}[]>(
      this.apiUrl
    );
  }
  getGoldPriceHistory() {
    return this.http.get<{
      karat: string;
      price: number;
      date: string;
    }[]>(
      `${this.apiUrl}/history`
    );
  }
 
}
