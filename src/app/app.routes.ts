import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { DetailProductComponent } from './pages/detail-product/detail-product.component';
import { AddCategoryComponent } from './components/add-category/add-category.component';
import { UpdateCategoryComponent } from './components/update-category/update-category.component';
import { GestionCategoryComponent } from './components/gestion-category/gestion-category.component';
import { RegisterVendeur } from './components/register-vendeur/register-vendeur';
import { Login } from './components/login/login/login';
import { ProductListComponent } from './components/product-list/product-list.component';
import { AddProducts } from './components/add-products/add-products/add-products';
import { UpdateProducts } from './components/update-products/update-products';
import { GestionProducts } from './components/gestion-products/gestion-products';
import { ListProducts } from './components/list-products/list-products';
import { Carts } from './components/carts/carts';
import { PasserCommande } from './components/passer-commande/passer-commande';

export const routes: Routes = [
    {path:'register-vendeur', component: RegisterVendeur},
    {path:'login', component: Login},
    {path:'add-category', component: AddCategoryComponent},
    {path:'categories/update/:id', component:UpdateCategoryComponent},
    {path:'gestion-category', component: GestionCategoryComponent},
    {path:'add-products', component: AddProducts},
    {path:'products/update/:id', component: UpdateProducts},
    {path:'gestion-products', component: GestionProducts},
    {path:'all-products', component: ListProducts},
    {path:'carts', component: Carts},
    {path:'passer-commande', component:PasserCommande},
    {path: 'search/:keyword', component: HomeComponent},
    {path: 'category/:id', component: HomeComponent},
    {path: 'products/:id', component: DetailProductComponent},
    {path: 'category', component: HomeComponent},
    {path: 'products', component: HomeComponent},
    {path:'product-list',component:ProductListComponent},
    {path: '', redirectTo: '/products', pathMatch: 'full'},
    {path: '**', redirectTo: '/products', pathMatch: 'full'}
];
