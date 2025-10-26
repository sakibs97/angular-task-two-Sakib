import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: 'root'
})

export class Cart{
private cartCount = new BehaviorSubject<number>(0)
cartCount$ = this.cartCount.asObservable()

addToCart(){
  this.cartCount.next(this.cartCount.value +1)
}
}
