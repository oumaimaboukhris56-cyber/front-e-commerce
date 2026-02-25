import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

     apiUrl="http://localhost:8080/client";
     constructor(private http: HttpClient){};
  
    GetAllClients() {
      return this.http.get(`${this.apiUrl}/getClient`);
    }
  
    getClientById(id: number){
      return this.http.get(`${this.apiUrl}/getClientById/${id}`);
    }
  
    saveClient(client: any):Observable<any>{
      const url = `${this.apiUrl}/saveClient`;
      return this.http.post<any>(url,client);
    }

    //addClientWithImage(on va utiliser cette api pas saveClient)
    addClient(client: any):Observable<any>{
      const url = `${this.apiUrl}/addClient`;
      return this.http.post<any>(url,client);
    }
  
    updateClient(id: number, client: any):Observable<any>{
      const url = `${this.apiUrl}/updateClient/${id}`;
      return this.http.put<any>(url,client);
    }
  
    deleteClient(id: number):Observable<any>{
      const url = `${this.apiUrl}/delete/${id}`;
      return this.http.delete(url);
    }

    //addProductToFavorites
    addProductToFavorites(clientId: number ,productId: number, favoris: any ):Observable<any>{
      const url = `${this.apiUrl}/addProductToFavorites/${clientId}/${productId}`;
      return this.http.post<any>(url,favoris);
    }

    //getFavorisByClientId
    getFavorisByClientId(clientId: number){
       const url = `${this.apiUrl}/getFavorisByClientId/${clientId}`;
       return this.http.get(url);
    }

    //getClientByName
    getClientByFullName(fullName: string){
      const url = `${this.apiUrl}/getClientByName`;
     return this.http.get(url, {
      params: { fullName: fullName }
      });
    }

    //registerClient
    registerClient(payload: any) {
  const url = `${this.apiUrl}/registerClient`;
  return this.http.post(url, payload);
}


}
