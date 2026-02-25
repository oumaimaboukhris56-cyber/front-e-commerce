import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class CategorysService {

   apiUrl="http://localhost:8080/category";
   constructor(private http: HttpClient){};

 getAllCategorys(): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/getCategory`);
}

  getCategoryById(id: number){
    return this.http.get(`${this.apiUrl}/getCategoryById/${id}`);
  }

  addCategory(category: any):Observable<any>{
    const url = `${this.apiUrl}/addCategory`;
    return this.http.post<any>(url,category);
  }

  updateCategory(id: number, category: any):Observable<any>{
    const url = `${this.apiUrl}/updateCategory/${id}`;
    return this.http.put<any>(url,category);
  }

  deleteCategory(id: number):Observable<any>{
    const url = `${this.apiUrl}/delete/${id}`;
    return this.http.delete<{ message: string }>(url);
  }
}
