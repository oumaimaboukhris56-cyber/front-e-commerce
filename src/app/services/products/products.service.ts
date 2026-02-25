import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
 apiUrl="http://localhost:8080/products";
 constructor(private http: HttpClient){};

  getAllProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl+'/getProduct');
  }

   getProductById(id: number){
    return this.http.get(`${this.apiUrl}/getById/${id}`);

  }


  createProduct(product:any):Observable<any>{
    return this.http.post<any>(this.apiUrl+'/addproduct',product);
  }

  updateProduct(id: number, product: any){
    return this.http.put<any>(`${this.apiUrl}/updateProduct/${id}`, product);
  }

  deleteProductById(id: number): Observable<any> {
    const url = `${this.apiUrl}/deleteProduct/${id}`;
    return this.http.delete(url);
  }

  addProductByCategoryAndIdVendeur(categoryId: number, vendeurId:number, product: any): Observable<any> {
    const url = `${this.apiUrl}/addProductByCategoryAndIdVendeur/${categoryId}/${vendeurId}`;
    return this.http.post<any>(url,product);
  }

  FindByVendeurId(vendeurId: number){
    const url = `${this.apiUrl}/FindByVendeurId/${vendeurId}`;
    return this.http.get(url);
  }

}
