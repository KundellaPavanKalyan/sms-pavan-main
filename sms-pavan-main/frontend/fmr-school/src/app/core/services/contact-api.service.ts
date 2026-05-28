import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export type ContactMessageRequest = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

@Injectable({ providedIn: 'root' })
export class ContactApiService {
  private readonly http = inject(HttpClient);

  submitMessage(body: ContactMessageRequest): Observable<{ id: string }> {
    return this.http.post<{ id: string }>(`${environment.apiBaseUrl}/api/contact/message`, body);
  }
}
