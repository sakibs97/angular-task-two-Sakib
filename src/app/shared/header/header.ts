import { Component } from '@angular/core';
import { Cart } from '../cart';
import { count } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
cartItemCount = 0

constructor(private cart: Cart){
  this.cart.cartCount$.subscribe(count =>this.cartItemCount = count)
}

// ngOnInit() {
//   this.Cart.car$.subscribe(count => {
//     this.cartItemCount = count;
//   });
// }

}
