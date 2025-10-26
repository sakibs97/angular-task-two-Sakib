import { Component } from '@angular/core';
import { ProductCard } from "../../shared/product-card/product-card";
import { NgFor, NgForOf } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [ProductCard, NgForOf, NgFor],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  products: any[] = [];
}
