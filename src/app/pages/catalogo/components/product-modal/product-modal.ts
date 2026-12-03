import { Component, input, output, signal } from '@angular/core';
import { Product } from '../../../../shared/models/product.model';

@Component({
  selector: 'app-product-modal',
  imports: [],
  templateUrl: './product-modal.html',
  styleUrl: './product-modal.scss',
})
export class ProductModal {
  readonly product = input.required<Product>();
  readonly close = output<void>();

  protected readonly zoomedImage = signal<string | null>(null);

  protected openZoom(image: string): void {
    this.zoomedImage.set(image);
  }

  protected closeZoom(): void {
    this.zoomedImage.set(null);
  }

  protected closeModal(): void {
    this.close.emit();
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      if (this.zoomedImage()) {
        this.closeZoom();
      } else {
        this.closeModal();
      }
    }
  }
}