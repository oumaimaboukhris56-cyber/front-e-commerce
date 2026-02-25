import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
   apiUrl="http://localhost:8080/order";
 constructor(private http: HttpClient){};

  addOrderByIdClientAndIdProducts(clientId: number, orderRequest: any): Observable<any> {
      const url = `${this.apiUrl}/addOrderByIdClientAndIdProducts/${clientId}`;
      return this.http.post<any>(url,orderRequest);
    }
}
