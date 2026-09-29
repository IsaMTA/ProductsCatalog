import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.less',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private http = inject(HttpClient);

  products: any[] = [];

  loading = true;
  error = '';

  // <-------- paginación

  currentPage = 1;
  itemsPerPage = 4;

  // calcula el número de páginas en función del número total de productos.
  get totalPages(): number {
    return Math.ceil(this.products.length / this.itemsPerPage);
  }

  get paginatedProducts(): any[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;

    return this.products.slice(start, end);
  }

  // genera los números de página que muestran los controles de paginación
  get pages(): number[] {
    return Array.from(
      { length: this.totalPages }, 
      (_, index) => index + 1
    );
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  // permite la navegación a una página específica
  goToPage(page: number): void {
    this.currentPage = page;
  }

  // -------->

  // llamada a la API para obtener la lista de productos
  load() {
    this.loading = true;
    this.error = '';

    this.http
      .get<any[]>('https://devsapihub.com/api-ecommerce')
      .subscribe({
        next: (data) => {
          //console.log(data);

          this.products = data;
          this.currentPage = 1;
          this.loading = false;
        },
        error: () => {
          this.error = 'Failed Request';
          this.loading = false;
        },
      });
  }

  // inicialiación del catálogo
  ngOnInit() {
    this.load();
  }
}
