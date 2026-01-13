import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import type { ActivatedRoute, Router } from "@angular/router"
import type { ProductoService } from "../../services/producto.service"
import type { CarritoService } from "../../services/carrito.service"
import type { AuthService } from "../../services/auth.service"

@Component({
  selector: "app-producto-detalle",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./producto-detalle.component.html",
  styleUrls: ["./producto-detalle.component.css"],
})
export class ProductoDetalleComponent implements OnInit {
  producto: any = null
  articuloSeleccionado: any = null
  cantidad = 1
  loading = true
  mensajeCarrito = ""

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productoService: ProductoService,
    private carritoService: CarritoService,
    private authService: AuthService,
  ) {}

  async ngOnInit(): Promise<void> {
    const id = Number(this.route.snapshot.paramMap.get("id"))
    try {
      this.producto = await this.productoService.obtenerProductoPorId(id)
      if (this.producto.articulos && this.producto.articulos.length > 0) {
        this.articuloSeleccionado = this.producto.articulos[0]
      }
      this.loading = false
    } catch (error) {
      this.loading = false
    }
  }

  seleccionarArticulo(articulo: any): void {
    this.articuloSeleccionado = articulo
  }

  agregarAlCarrito(): void {
    if (!this.authService.isAuthenticated()) {
      // Redirigir a login con mensaje
      this.router.navigate(["/login"], {
        queryParams: { returnUrl: this.router.url, message: "Debes iniciar sesión para comprar" },
      })
      return
    }

    if (this.articuloSeleccionado) {
      const agregado = this.carritoService.agregarAlCarrito({
        articuloId: this.articuloSeleccionado.id,
        nombre: this.producto.nombre,
        precio: this.articuloSeleccionado.precio,
        cantidad: this.cantidad,
        imagen: this.articuloSeleccionado.imagenes?.[0],
      })

      if (agregado) {
        this.mensajeCarrito = "Producto agregado al carrito"
        setTimeout(() => (this.mensajeCarrito = ""), 3000)
      }
    }
  }

  comprarAhora(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(["/login"], {
        queryParams: { returnUrl: this.router.url, message: "Debes iniciar sesión para comprar" },
      })
      return
    }

    this.agregarAlCarrito()
    this.router.navigate(["/carrito"])
  }
}
