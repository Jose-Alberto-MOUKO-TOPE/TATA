import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink } from "@angular/router"
import { FormsModule } from "@angular/forms"
import type { HttpClient } from "@angular/common/http"
import type { NotificacionService } from "../../services/notificacion.service"
import type { ArticuloService } from "../../services/articulo.service"

interface Producto {
  id: number
  nombre: string
  descripcion: string
  estado: "PENDIENTE" | "APROBADO" | "RECHAZADO"
  categoria: any
  fechaCreacion: string
}

interface Articulo {
  id: number
  producto: Producto
  precio: number
  estado: "DISPONIBLE" | "RESERVADO" | "VENDIDO"
  fechaPublicacion: string
}

interface SlotInfo {
  slotsDisponibles: number
  slotsUsados: number
  slotsTotal: number
}

@Component({
  selector: "app-vendedor-dashboard",
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: "./vendedor-dashboard.component.html",
  styleUrls: ["./vendedor-dashboard.component.css"],
})
export class VendedorDashboardComponent implements OnInit {
  activeTab: "productos" | "articulos" | "nuevo" = "productos"

  productos: Producto[] = []
  articulos: Articulo[] = []
  slotInfo: SlotInfo | null = null

  // Formulario nuevo producto
  nuevoProducto = {
    nombre: "",
    descripcion: "",
    categoriaId: 0,
  }

  categorias: any[] = []
  isLoading = false
  errorMessage = ""
  successMessage = ""

  notificacionesNoLeidas = 0

  nuevoArticulo = {
    productoId: 0,
    precio: 0,
    condicion: "",
    descripcion: "",
    imagenes: [],
  }

  mostrarFormularioArticulo = false

  private apiUrl = "http://localhost:8080/api"

  constructor(
    private http: HttpClient,
    private notificacionService: NotificacionService,
    private articuloService: ArticuloService,
  ) {}

  ngOnInit(): void {
    this.cargarDatos()
    this.cargarNotificaciones()
  }

  async cargarDatos(): Promise<void> {
    await this.cargarProductos()
    await this.cargarArticulos()
    await this.cargarSlots()
    await this.cargarCategorias()
  }

  async cargarProductos(): Promise<void> {
    try {
      this.productos = (await this.http
        .get<Producto[]>(`${this.apiUrl}/productos/vendedor/mis-productos`)
        .toPromise()) as Producto[]
    } catch (error) {
      console.error("Error cargando productos:", error)
    }
  }

  async cargarArticulos(): Promise<void> {
    try {
      this.articulos = (await this.http
        .get<Articulo[]>(`${this.apiUrl}/articulos/vendedor/mis-articulos`)
        .toPromise()) as Articulo[]
    } catch (error) {
      console.error("Error cargando artículos:", error)
    }
  }

  async cargarSlots(): Promise<void> {
    try {
      this.slotInfo = (await this.http.get<SlotInfo>(`${this.apiUrl}/vendedores/slots`).toPromise()) as SlotInfo
    } catch (error) {
      console.error("Error cargando slots:", error)
    }
  }

  async cargarCategorias(): Promise<void> {
    try {
      this.categorias = (await this.http.get<any[]>(`${this.apiUrl}/categorias/aprobadas`).toPromise()) as any[]
    } catch (error) {
      console.error("Error cargando categorías:", error)
    }
  }

  async crearProducto(): Promise<void> {
    if (!this.nuevoProducto.nombre || !this.nuevoProducto.descripcion || !this.nuevoProducto.categoriaId) {
      this.errorMessage = "Por favor completa todos los campos"
      return
    }

    this.isLoading = true
    this.errorMessage = ""
    this.successMessage = ""

    try {
      await this.http.post(`${this.apiUrl}/productos`, this.nuevoProducto).toPromise()
      this.successMessage = "Producto creado exitosamente. Pendiente de aprobación."
      this.nuevoProducto = { nombre: "", descripcion: "", categoriaId: 0 }
      await this.cargarProductos()
      this.isLoading = false
    } catch (error) {
      this.errorMessage = "Error al crear producto"
      this.isLoading = false
    }
  }

  async cargarNotificaciones(): Promise<void> {
    try {
      const notifs = await this.notificacionService.obtenerNoLeidas()
      this.notificacionesNoLeidas = notifs.length
    } catch (error) {
      console.error("Error cargando notificaciones:", error)
    }
  }

  async crearArticulo(): Promise<void> {
    if (!this.nuevoArticulo.productoId || !this.nuevoArticulo.precio || !this.nuevoArticulo.condicion) {
      await this.notificacionService.crearNotificacion("WARNING", "Por favor completa todos los campos")
      return
    }

    if (this.slotInfo && this.slotInfo.slotsDisponibles <= 0) {
      await this.notificacionService.crearNotificacion(
        "ERROR",
        `Has alcanzado el límite de ${this.slotInfo.slotsTotal} artículos publicados. Debes vender o despublicar artículos para liberar slots.`,
      )
      return
    }

    this.isLoading = true
    try {
      await this.articuloService.crear(this.nuevoArticulo)
      await this.notificacionService.crearNotificacion("SUCCESS", "Artículo creado y publicado exitosamente")
      this.nuevoArticulo = { productoId: 0, precio: 0, condicion: "", descripcion: "", imagenes: [] }
      this.mostrarFormularioArticulo = false
      await this.cargarArticulos()
      await this.cargarSlots()
      this.isLoading = false
    } catch (error: any) {
      if (error.status === 400 && error.error.message?.includes("slots")) {
        await this.notificacionService.crearNotificacion("ERROR", error.error.message)
      } else {
        await this.notificacionService.crearNotificacion("ERROR", "Error al crear artículo")
      }
      this.isLoading = false
    }
  }

  async despublicarArticulo(id: number): Promise<void> {
    if (confirm("¿Deseas despublicar este artículo? Esto liberará un slot.")) {
      try {
        await this.articuloService.despublicar(id)
        await this.notificacionService.crearNotificacion("SUCCESS", "Artículo despublicado. Slot liberado.")
        await this.cargarArticulos()
        await this.cargarSlots()
      } catch (error) {
        await this.notificacionService.crearNotificacion("ERROR", "Error al despublicar artículo")
      }
    }
  }

  getEstadoBadgeClass(estado: string): string {
    const map: any = {
      PENDIENTE: "badge-warning",
      APROBADO: "badge-success",
      RECHAZADO: "badge-danger",
      DISPONIBLE: "badge-success",
      RESERVADO: "badge-warning",
      VENDIDO: "badge-gray",
    }
    return map[estado] || ""
  }
}
