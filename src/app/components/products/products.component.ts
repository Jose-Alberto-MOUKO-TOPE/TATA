import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import type { Producto } from "../../models/producto.model"

@Component({
  selector: "app-products",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./products.component.html",
  styleUrls: ["./products.component.css"],
})
export class ProductsComponent implements OnInit {
  productos: Producto[] = []
  filtrosAbiertos = false

  ngOnInit(): void {
    this.cargarProductos()
  }

  cargarProductos(): void {
    this.productos = [
      {
        id: 1,
        nombre: "iPhone 13 Pro Max - 256GB",
        descripcion: "Excelente estado",
        precio: 850.0,
        imagen: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400",
        categoria: "Electrónica",
        estado: "Como nuevo",
        numeroVistas: 234,
        vendedorVerificado: true,
      },
      {
        id: 2,
        nombre: "Silla Herman Miller Aeron",
        descripcion: "Buen estado",
        precio: 650.0,
        imagen: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400",
        categoria: "Muebles",
        estado: "Buen estado",
        numeroVistas: 188,
        vendedorVerificado: true,
      },
      {
        id: 3,
        nombre: "Camara Sony A7III + Lente",
        descripcion: "Usado",
        precio: 1400.0,
        imagen: "https://images.unsplash.com/photo-1606980620773-a94f7c6d5b3b?w=400",
        categoria: "Fotografía",
        estado: "Usado",
        numeroVistas: 466,
        vendedorVerificado: true,
      },
      {
        id: 4,
        nombre: "MacBook Air M1 2020",
        descripcion: "Como nuevo",
        precio: 750.0,
        imagen: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
        categoria: "Informática",
        estado: "Como nuevo",
        numeroVistas: 367,
        vendedorVerificado: true,
      },
      {
        id: 5,
        nombre: "Bicicleta de Carretera Trek",
        descripcion: "Deportes",
        precio: 450.0,
        imagen: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400",
        categoria: "Deportes",
        estado: "Buen estado",
        numeroVistas: 123,
        vendedorVerificado: true,
      },
      {
        id: 6,
        nombre: "Vintage Denim Jacket Levi's",
        descripcion: "Moda",
        precio: 85.0,
        imagen: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
        categoria: "Moda",
        estado: "Usado",
        numeroVistas: 89,
        vendedorVerificado: false,
      },
      {
        id: 7,
        nombre: "Nintendo Switch OLED",
        descripcion: "Videojuegos",
        precio: 280.0,
        imagen: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400",
        categoria: "Videojuegos",
        estado: "Nuevo",
        numeroVistas: 198,
        vendedorVerificado: true,
      },
      {
        id: 8,
        nombre: "Mesa de Centro Nogal",
        descripcion: "Hogar",
        precio: 320.0,
        imagen: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400",
        categoria: "Hogar",
        estado: "Buen estado",
        numeroVistas: 145,
        vendedorVerificado: true,
      },
    ]
  }

  toggleFiltros(): void {
    this.filtrosAbiertos = !this.filtrosAbiertos
  }
}
