import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthserviceService {
  constructor(private http: HttpClient) {}

  getRandomData() {
    return this.http.get(
      'https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.58&hourly=temperature_2m'
    );
  }

  resgisterUser(param: any) {
    return this.http.post(
      'https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.58&hourly=temperature_2m',
      {
        payload: param,
      }
    );
  }

  getHomePageMenu() {
    return [
      { label: 'Home', url: '/' },
      { label: 'Blog', url: '/blog' },
      { label: 'Contact', url: '/contact' },
      { label: 'Listing', url: 'listing' },
      { label: 'Users', url: 'user/120' },
    ];
  }
}
