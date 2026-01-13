import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import type { Router } from "@angular/router"
import type { AuthService } from "../../services/auth.service"
import type { ProductoService } from "../../services/producto.service"
import type { CategoriaService } from "../../services/categoria.service"
import type { SlotService } from "../../services/slot.service"
import type { UsuarioService } from "../../services/usuario.service"
import type { NotificacionService } from "../../services/notificacion.service"

@Component({
  selector: "app-admin-dashboard",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./admin-dashboard.component.html",
  styleUrls: ["./admin-dashboard.component.css"],
})
export class AdminDashboardComponent implements OnInit {
  activeTab: "categorias" | "productos" | "slots" | "usuarios" = "categorias"

  // Categorías
  categoriasPendientes: any[] = []
  categoriasAprobadas: any[] = []

  // Productos
  productosPendientes: any[] = []
  productosAprobados: any[] = []

  // Slots
  slotsConfig: any[] = []
  nuevoSlot = {
    categoriaId: 0,
    cantidadSlots: 0,
  }

  // Usuarios
  vendedores: any[] = []

  motivoRechazo = ""
  mostrarModalRechazo = false
  itemRechazo: { tipo: "categoria" | "producto"; id: number } | null = null

  constructor(
    private authService: AuthService,
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private slotService: SlotService,
    private usuarioService: UsuarioService,
    private notificacionService: NotificacionService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.cargarDatos()
  }

  async cargarDatos(): Promise<void> {
    await this.cargarCategorias()
    await this.cargarProductos()
    await this.cargarSlots()
    await this.cargarVendedores()
  }

  async cargarCategorias(): Promise<void> {
    try {
      const categorias = await this.categoriaService.obtenerTodas()
      this.categoriasPendientes = categorias.filter((c) => c.estado === "PENDIENTE")
      this.categoriasAprobadas = categorias.filter((c) => c.estado === "APROBADO")
    } catch (error) {
      console.error("Error al cargar categorías:", error)
    }
  }

  async cargarProductos(): Promise<void> {
    try {
      const productos = await this.productoService.obtenerTodos()
      this.productosPendientes = productos.filter((p) => p.estado === "PENDIENTE")
      this.productosAprobados = productos.filter((p) => p.estado === "APROBADO")
    } catch (error) {
      console.error("Error al cargar productos:", error)
    }
  }

  async cargarSlots(): Promise<void> {
    try {
      this.slotsConfig = await this.slotService.obtenerTodos()
    } catch (error) {
      console.error("Error al cargar slots:", error)
    }
  }

  async cargarVendedores(): Promise<void> {
    try {
      this.vendedores = await this.usuarioService.obtenerVendedores()
    } catch (error) {
      console.error("Error al cargar vendedores:", error)
    }
  }

  async aprobarCategoria(id: number): Promise<void> {
    try {
      await this.categoriaService.aprobar(id)
      await this.cargarCategorias()
      alert("Categoría aprobada exitosamente")
    } catch (error) {
      console.error("Error al aprobar categoría:", error)
      alert("Error al aprobar categoría")
    }
  }

  rechazarCategoria(id: number): void {
    this.itemRechazo = { tipo: "categoria", id }
    this.mostrarModalRechazo = true
  }

  async aprobarProducto(id: number): Promise<void> {
    try {
      await this.productoService.aprobar(id)
      await this.cargarProductos()
      await this.notificacionService.crearNotificacion("SUCCESS", "Producto aprobado exitosamente")
    } catch (error) {
      console.error("Error al aprobar producto:", error)
      await this.notificacionService.crearNotificacion("ERROR", "Error al aprobar producto")
    }
  }

  rechazarProducto(id: number): void {
    this.itemRechazo = { tipo: "producto", id }
    this.mostrarModalRechazo = true
  }

  solicitarRechazoProducto(id: number): void {
    this.itemRechazo = { tipo: "producto", id }
    this.mostrarModalRechazo = true
  }

  solicitarRechazoCategoria(id: number): void {
    this.itemRechazo = { tipo: "categoria", id }
    this.mostrarModalRechazo = true
  }

  async confirmarRechazo(): Promise<void> {
    if (!this.motivoRechazo.trim()) {
      alert("Por favor ingresa el motivo del rechazo")
      return
    }

    if (!this.itemRechazo) return

    const datos = {
      motivo: this.motivoRechazo,
    }

    try {
      if (this.itemRechazo.tipo === "producto") {
        await this.productoService.rechazarConMotivo(this.itemRechazo.id, datos)
        await this.cargarProductos()
        await this.notificacionService.crearNotificacion("SUCCESS", "Producto rechazado. El vendedor fue notificado.")
      } else if (this.itemRechazo.tipo === "categoria") {
        await this.categoriaService.rechazarConMotivo(this.itemRechazo.id, datos)
        await this.cargarCategorias()
        await this.notificacionService.crearNotificacion("SUCCESS", "Categoría rechazada")
      }
      this.cerrarModalRechazo()
    } catch (error) {
      console.error("Error al rechazar:", error)
      await this.notificacionService.crearNotificacion("ERROR", "Error al procesar rechazo")
    }
  }

  cerrarModalRechazo(): void {
    this.mostrarModalRechazo = false
    this.motivoRechazo = ""
    this.itemRechazo = null
  }

  async activarVendedor(id: number): Promise<void> {
    try {
      await this.usuarioService.activarUsuario(id)
      await this.cargarVendedores()
      await this.notificacionService.crearNotificacion("SUCCESS", "Vendedor activado")
    } catch (error) {
      console.error("Error al activar vendedor:", error)
      await this.notificacionService.crearNotificacion("ERROR", "Error al activar vendedor")
    }
  }

  async desactivarVendedor(id: number): Promise<void> {
    if (confirm("¿Está seguro de desactivar este vendedor?")) {
      try {
        await this.usuarioService.desactivarUsuario(id)
        await this.cargarVendedores()
        await this.notificacionService.crearNotificacion("WARNING", "Vendedor desactivado")
      } catch (error) {
        console.error("Error al desactivar vendedor:", error)
        await this.notificacionService.crearNotificacion("ERROR", "Error al desactivar vendedor")
      }
    }
  }

  async configurarSlot(): Promise<void> {
    if (this.nuevoSlot.categoriaId && this.nuevoSlot.cantidadSlots > 0) {
      try {
        await this.slotService.configurar(this.nuevoSlot)
        await this.cargarSlots()
        this.nuevoSlot = { categoriaId: 0, cantidadSlots: 0 }
        alert("Slot configurado exitosamente")
      } catch (error) {
        console.error("Error al configurar slot:", error)
        alert("Error al configurar slot")
      }
    }
  }

  cambiarTab(tab: "categorias" | "productos" | "slots" | "usuarios"): void {
    this.activeTab = tab
  }

  cerrarSesion(): void {
    this.authService.logout()
    this.router.navigate(["/"])
  }
}
