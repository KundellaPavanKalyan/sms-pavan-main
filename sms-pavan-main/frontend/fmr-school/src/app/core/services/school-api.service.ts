import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export type SchoolInfo = {
  name: string;
  tagline: string;
  api: string;
};

@Injectable({ providedIn: 'root' })
export class SchoolApiService {
  private readonly http = inject(HttpClient);

  getInfo(): Observable<SchoolInfo> {
    return this.http.get<SchoolInfo>(`${environment.apiBaseUrl}/api/school/info`);
  }
}
