import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Vendeur {

   apiUrl="http://localhost:8080/vendeur";
     constructor(private http: HttpClient){};
  
   registerVendeur(vendeur: any):Observable<any>{
      const url = `${this.apiUrl}/registerVendeur`;
      return this.http.post<any>(url,vendeur);
    }

}
