import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Cart } from '../cart';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
@Input() product: any;

constructor(private cart:Cart){}

addToCart(){
  this.cart.addToCart()
  console.log('Add to cart', this.product.name);
}
}

