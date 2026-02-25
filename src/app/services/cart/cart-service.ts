import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {
private storageKey = 'cart';

  // Récupérer le panier
  getCart(): any[] {
    const cart = localStorage.getItem(this.storageKey);
    return cart ? JSON.parse(cart) : [];
  }

//   getQuantity(product: any): number {
//   const cart = JSON.parse(
//     localStorage.getItem(this.storageKey) || '[]'
//   );

//   const foundProduct = cart.find(
//     (item: any) => item.id === product.id
//   );

//   return foundProduct ? foundProduct.quantity : 0;
// }


  // Ajouter un produit au panier
  addToCart(product: any): void {
    const cart = this.getCart();

    const existingProduct = cart.find(
      (item: any) => item.id === product.id
    );

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    localStorage.setItem(this.storageKey, JSON.stringify(cart));
  }

  // Supprimer un produit
  removeFromCart(productId: number): void {
    const cart = this.getCart().filter(
      (item: any) => item.id !== productId
    );
    localStorage.setItem(this.storageKey, JSON.stringify(cart));
  }

  // Vider le panier
  clearCart(): void {
    localStorage.removeItem(this.storageKey);
  }

  // +1 quantité
increase(product: any): number {
  const cart = this.getCart();
  const item = cart.find(p => p.id === product.id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem(this.storageKey, JSON.stringify(cart));
  return item ? item.quantity : 1;
}

// -1 quantité
decrease(product: any): number {
  const cart = this.getCart();
  const item = cart.find(p => p.id === product.id);

  if (!item) return 0;

  item.quantity--;

  if (item.quantity <= 0) {
    cart.splice(cart.indexOf(item), 1);
    localStorage.setItem(this.storageKey, JSON.stringify(cart));
    return 0;
  }

  localStorage.setItem(this.storageKey, JSON.stringify(cart));
  return item.quantity;
}

}
