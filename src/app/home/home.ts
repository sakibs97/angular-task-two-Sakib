import { Component } from '@angular/core';
import { Header } from "../shared/header/header";
import { Products } from "./products/products";

@Component({
  selector: 'app-home',
  imports: [Header, Products],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
