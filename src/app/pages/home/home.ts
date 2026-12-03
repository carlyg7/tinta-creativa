import { Component, inject } from '@angular/core';
import { Header } from '../../shared/components/header/header';
import { Banner } from './components/banner/banner';
import { ProductCard } from '../catalogo/components/product-card/product-card';
import { ProductsService } from '../../core/services/products.service';

@Component({
  selector: 'app-home',
  imports: [Header, Banner, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly productsService = inject(ProductsService);

  protected readonly featuredProducts =
    this.productsService.featuredProducts;
}