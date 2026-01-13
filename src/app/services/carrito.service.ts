import { Injectable } from "@angular/core"
import type { AuthService } from "./auth.service"
import type { Router } from "@angular/router"

export interface ItemCarrito {
  articuloId: number
  nombre: string
  precio: number
  cantidad: number
  imagen?: string
}

@Injectable({
  providedIn: "root",
})
export class CarritoService {
  private items: ItemCarrito[] = []
  private itemsChangeCallbacks: Array<(items: ItemCarrito[]) => void> = []

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {
    // Cargar carrito del localStorage solo si está autenticado
    if (this.authService.isAuthenticated()) {
      const savedCart = localStorage.getItem("carrito")
      if (savedCart) {
        this.items = JSON.parse(savedCart)
      }
    }
  }

  onItemsChange(callback: (items: ItemCarrito[]) => void): void {
    this.itemsChangeCallbacks.push(callback)
    callback(this.items) // Emitir valor actual inmediatamente
  }

  removeItemsChangeCallback(callback: (items: ItemCarrito[]) => void): void {
    const index = this.itemsChangeCallbacks.indexOf(callback)
    if (index > -1) {
      this.itemsChangeCallbacks.splice(index, 1)
    }
  }

  private notifyItemsChange(): void {
    this.itemsChangeCallbacks.forEach((callback) => callback(this.items))
  }

  getItems(): ItemCarrito[] {
    return this.items
  }

  agregarAlCarrito(articulo: ItemCarrito): boolean {
    if (!this.authService.isAuthenticated()) {
      // Redirigir a login si no está autenticado
      this.router.navigate(["/login"], {
        queryParams: { returnUrl: this.router.url },
      })
      return false
    }

    const existente = this.items.find((item) => item.articuloId === articulo.articuloId)

    if (existente) {
      existente.cantidad += articulo.cantidad
    } else {
      this.items.push(articulo)
    }

    this.notifyItemsChange()
    this.guardarEnStorage()
    return true
  }

  eliminarDelCarrito(articuloId: number): void {
    this.items = this.items.filter((item) => item.articuloId !== articuloId)
    this.notifyItemsChange()
    this.guardarEnStorage()
  }

  actualizarCantidad(articuloId: number, cantidad: number): void {
    const item = this.items.find((i) => i.articuloId === articuloId)
    if (item) {
      item.cantidad = cantidad
      this.notifyItemsChange()
      this.guardarEnStorage()
    }
  }

  limpiarCarrito(): void {
    this.items = []
    this.notifyItemsChange()
    localStorage.removeItem("carrito")
  }

  obtenerTotal(): number {
    return this.items.reduce((total, item) => total + item.precio * item.cantidad, 0)
  }

  obtenerCantidadTotal(): number {
    return this.items.reduce((total, item) => total + item.cantidad, 0)
  }

  private guardarEnStorage(): void {
    localStorage.setItem("carrito", JSON.stringify(this.items))
  }
}
