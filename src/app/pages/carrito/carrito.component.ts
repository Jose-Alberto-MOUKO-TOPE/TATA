import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink } from "@angular/router"
import type { CarritoService } from "../../services/carrito.service"
import type { ItemCarrito } from "../../services/carrito.service"

@Component({
  selector: "app-carrito",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./carrito.component.html",
  styleUrls: ["./carrito.component.css"],
})
export class CarritoComponent implements OnInit {
  items: ItemCarrito[] = []
  total = 0

  constructor(private carritoService: CarritoService) {}

  ngOnInit(): void {
    this.carritoService.items$.subscribe((items) => {
      this.items = items
      this.total = this.carritoService.obtenerTotal()
    })
  }

  eliminarItem(articuloId: number): void {
    this.carritoService.eliminarDelCarrito(articuloId)
  }

  actualizarCantidad(articuloId: number, cantidad: number): void {
    if (cantidad > 0) {
      this.carritoService.actualizarCantidad(articuloId, cantidad)
    }
  }

  procederAlPago(): void {
    // Lógica de pago
    alert("Funcionalidad de pago en desarrollo")
  }
}
