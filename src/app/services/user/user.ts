import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class User {
   apiUrl="http://localhost:8080/api/v1/user";
     constructor(private http: HttpClient){};
  
  login(loginRequest: any):Observable<any>{
    const url = `${this.apiUrl}/login`;
    return this.http.post<any>(url, loginRequest);
  }

  getUserByUserName(userName: string):Observable<any>{
    const url = `${this.apiUrl}/username/${userName}`;
    return this.http.get<any>(url);
  }

}
