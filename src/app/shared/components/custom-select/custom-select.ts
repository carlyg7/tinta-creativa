
import {
  Component,
  ElementRef,
  HostListener,
  input,
  output,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-custom-select',
  imports: [],
  templateUrl: './custom-select.html',
  styleUrl: './custom-select.scss',
})
export class CustomSelect {
  readonly options = input.required<string[]>();
  readonly value = input<string[]>([]);
  readonly label = input('');
  readonly placeholder = input('Selecciona una opción');

  readonly valueChange = output<string[]>();

  protected readonly isOpen = signal(false);

  constructor(private readonly elementRef: ElementRef<HTMLElement>) {}

  protected toggleDropdown(): void {
    this.isOpen.update((open) => !open);
  }

  protected selectOption(option: string): void {
    const currentValues = this.value();

    let newValues: string[];

    if (option === 'Todos') {
      newValues = ['Todos'];
    } else {
      const selectedValues = currentValues.filter(
        (value) => value !== 'Todos'
      );

      newValues = selectedValues.includes(option)
        ? selectedValues.filter((value) => value !== option)
        : [...selectedValues, option];

      if (newValues.length === 0) {
        newValues = ['Todos'];
      }
    }

    this.valueChange.emit(newValues);
  }

  protected isSelected(option: string): boolean {
    return this.value().includes(option);
  }

  protected get displayValue(): string {
    const selected = this.value();

    if (selected.length === 0 || selected.includes('Todos')) {
      return 'Todos';
    }

    if (selected.length === 1) {
      return selected[0];
    }

    return `${selected.length} categorías seleccionadas`;
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.isOpen.set(false);
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      this.isOpen.set(true);
    }
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    const target = event.target;

    if (
      target instanceof Node &&
      !this.elementRef.nativeElement.contains(target)
    ) {
      this.isOpen.set(false);
    }
  }
}
