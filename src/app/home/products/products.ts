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
  public productsList = [
    {
      id: 1,
      name: 'iPhone 15 Pro',
      price: 999,
      image: 'https://www.applegadgetsbd.com/_next/image?url=https%3A%2F%2Fadminapi.applegadgetsbd.com%2Fstorage%2Fmedia%2Flarge%2FiPhone-15-Plus-(2)-(5)-1544.jpg&w=640&q=100',
      category: 'Electronics',
      description: 'Latest iPhone with advanced camera system'
    },
    {
      id: 2,
      name: 'MacBook Air M2',
      price: 1299,
      image: 'https://adminapi.applegadgetsbd.com/storage/media/large/MacBook-Air-M2-13.6-inch-8256GB-midnight-1121.jpg',
      category: 'Electronics',
      description: 'Powerful laptop with M2 chip'
    },
    {
      id: 3,
      name: 'AirPods Pro',
      price: 249,
      image: 'https://assets.gadgetandgear.com/upload/product/20231109_1699518759_729998.jpeg',
      category: 'Electronics',
      description: 'Wireless earbuds with noise cancellation'
    },
    {
      id: 4,
      name: 'Apple Watch',
      price: 399,
      image: 'https://www.applegadgetsbd.com/_next/image?url=https%3A%2F%2Fadminapi.applegadgetsbd.com%2Fstorage%2Fmedia%2Flarge%2FApple-Watch-Series-10-Aluminum-Silver-7765.jpg&w=3840&q=100',
      category: 'Wearables',
      description: 'Smartwatch with health tracking'
    },
    {
      id: 5,
      name: 'iPad Pro',
      price: 1099,
      image: 'https://mobilexchangebd.com/storage/products/ipad-pro-m2-2022-11inch-space-gray-9527.jpg',
      category: 'Electronics',
      description: 'Professional tablet for creatives'
    },
    {
      id: 6,
      name: 'Nike Air Max',
      price: 129,
      image: 'https://i5.walmartimages.com/seo/Nike-Men-s-Air-Max-Excee-Running-Athletic-Sneakers_628445db-e7e1-466a-ba0a-6480efe0d3cc.d2da155e97ab4d1508998663ac10fd4e.jpeg',
      category: 'Footwear',
      description: 'Comfortable running shoes'
    },
    {
      id: 7,
      name: 'Samsung Galaxy S24 Ultra',
      price: 1199,
      image: 'https://www.applegadgetsbd.com/_next/image?url=https%3A%2F%2Fadminapi.applegadgetsbd.com%2Fstorage%2Fmedia%2Flarge%2FGalaxy-S24-Ultra-Titanium-Black-1587.jpg&w=3840&q=100',
      category: 'Electronics',
      description: 'Premium Android smartphone with S Pen'
    },
    {
      id: 8,
      name: 'Sony WH-1000XM5',
      price: 399,
      image: 'https://m.media-amazon.com/images/I/61SUj2aKoEL._AC_SL1500_.jpg',
      category: 'Electronics',
      description: 'Industry-leading noise canceling headphones'
    },
    {
      id: 9,
      name: 'Dell XPS 13',
      price: 999,
      image: 'https://adminapi.applegadgetsbd.com/storage/media/large/XPS-13-9315-7034.jpg',
      category: 'Electronics',
      description: 'Ultra-thin laptop with stunning display'
    },
    {
      id: 10,
      name: 'Canon EOS R5',
      price: 3899,
      image: 'https://www.startech.com.bd/image/cache/catalog/camera/dslr-camera/canon/eos-r5/eos-r5-01-500x500.webp',
      description: 'Professional mirrorless camera'
    },
    {
      id: 11,
      name: 'Adidas Ultraboost 22',
      price: 180,
      image: 'https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/fbaf991a78bc4896a3e9ad7800abcec6_9366/Ultraboost_22_Shoes_Black_GZ0127_01_standard.jpg',
      category: 'Footwear',
      description: 'High-performance running shoes'
    },
    {
      id: 12,
      name: 'Levi\'s 501 Jeans',
      price: 89,
      image: 'https://i5.walmartimages.com/seo/Levi-s-Men-s-501-Original-Fit-Jeans_d88ed239-b830-458d-896a-94b25e6bc0ce.b84e99c57efcbdc9f16c05836cc10806.jpeg',
      category: 'Clothing',
      description: 'Classic straight-fit denim jeans'
    },
    {
      id: 13,
      name: 'KitchenAid Stand Mixer',
      price: 329,
      image: 'https://i5.walmartimages.com/seo/KitchenAid-Classic-Series-4-5-Quart-Tilt-Head-Stand-Mixer-Onyx-Black-K45SS_c684367a-f3de-436a-86bf-0f572e0f40dd.c65e4d7b7da28b63c9b0d466b2e5c293.jpeg',
      category: 'Home & Kitchen',
      description: 'Professional-grade stand mixer'
    },
    {
      id: 14,
      name: 'Dyson V15 Detect',
      price: 649,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5GEe1cyaB5fvZvwvm08Mb763xQ1pyA5lIgA&s',
      category: 'Home & Kitchen',
      description: 'Cordless vacuum with laser dust detection'
    },
    {
      id: 15,
      name: 'Ray-Ban Aviator Classic',
      price: 154,
      image: 'https://img.drz.lazcdn.com/static/bd/p/fa54315bbb024e8dc3a56ba4527889b5.jpg_720x720q80.jpg',
      category: 'Accessories',
      description: 'Timeless aviator sunglasses'
    }

  ];
}
