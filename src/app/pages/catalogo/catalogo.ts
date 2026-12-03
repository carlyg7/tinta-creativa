import { Component, computed, inject, signal } from '@angular/core';
import { Header } from '../../shared/components/header/header';
import { ProductCard } from './components/product-card/product-card';
import { ProductModal } from './components/product-modal/product-modal';
import { CustomSelect } from '../../shared/components/custom-select/custom-select';
import { ProductsService } from '../../core/services/products.service';
import { Product } from '../../shared/models/product.model';

@Component({
  selector: 'app-catalogo',
  imports: [Header, ProductCard, ProductModal, CustomSelect],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo {
  private readonly productsService = inject(ProductsService);

  protected readonly products = this.productsService.products;

  protected readonly searchTerm = signal('');

  protected readonly selectedCategory = signal<string[]>(['Todos']);

  protected readonly selectedProduct = signal<Product | null>(null);

  protected readonly categories = computed(() => [
    'Todos',
    ...[...new Set(this.products().map(product => product.name))]
      .sort((a, b) =>
        a.localeCompare(b, 'es', { sensitivity: 'base' })
      ),
  ]);

  protected readonly filteredProducts = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const selectedCategories = this.selectedCategory();

    return this.products()
      .filter(product => {
        const matchesSearch =
          product.name.toLowerCase().includes(search) ||
          product.subname.toLowerCase().includes(search);

        const matchesCategory =
          selectedCategories.includes('Todos') ||
          selectedCategories.includes(product.name);

        return matchesSearch && matchesCategory;
      })
      .sort((a, b) =>
        a.name.localeCompare(b.name, 'es', { sensitivity: 'base' })
      );
  });

  protected onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  protected readonly featuredProducts =
    this.productsService.featuredProducts;

  protected readonly hasActiveFilters = computed(() =>
    this.searchTerm().trim() !== '' ||
    !this.selectedCategory().includes('Todos')
  );

  protected openProduct(product: Product): void {
    this.selectedProduct.set(product);
  }

  protected closeProduct(): void {
    this.selectedProduct.set(null);
  }
}