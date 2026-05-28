import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export type AdmissionEnquiryRequest = {
  parentName: string;
  email: string;
  phone: string;
  studentName: string;
  grade: string;
  message?: string;
};

@Injectable({ providedIn: 'root' })
export class AdmissionsApiService {
  private readonly http = inject(HttpClient);

  submitEnquiry(body: AdmissionEnquiryRequest): Observable<{ id: string }> {
    return this.http.post<{ id: string }>(`${environment.apiBaseUrl}/api/admissions/enquiry`, body);
  }
}
