import { Component, type OnInit, type OnDestroy } from "@angular/core"
import { CommonModule } from "@angular/common"
import type { NotificacionService, Notificacion } from "../../services/notificacion.service"

@Component({
  selector: "app-notificaciones",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./notificaciones.component.html",
  styleUrls: ["./notificaciones.component.css"],
})
export class NotificacionesComponent implements OnInit, OnDestroy {
  mostrarPanel = false
  notificaciones: Notificacion[] = []
  noLeidas = 0
  toasts: Notificacion[] = []

  private notificacionCallback: ((notif: Notificacion) => void) | null = null

  constructor(private notificacionService: NotificacionService) {}

  ngOnInit(): void {
    this.cargarNotificaciones()

    this.notificacionCallback = (notif: Notificacion) => {
      this.mostrarToast(notif)
      this.cargarNotificaciones()
    }

    this.notificacionService.onNotificacion(this.notificacionCallback)
  }

  ngOnDestroy(): void {
    if (this.notificacionCallback) {
      this.notificacionService.removeNotificacionCallback(this.notificacionCallback)
    }
  }

  async cargarNotificaciones(): Promise<void> {
    try {
      const notifs = await this.notificacionService.obtenerNotificaciones()
      this.notificaciones = notifs
      this.noLeidas = notifs.filter((n) => !n.leida).length
    } catch (error) {
      console.error("Error cargando notificaciones:", error)
    }
  }

  togglePanel(): void {
    this.mostrarPanel = !this.mostrarPanel
  }

  async marcarComoLeida(notif: Notificacion): Promise<void> {
    if (!notif.leida) {
      try {
        await this.notificacionService.marcarComoLeida(notif.id)
        await this.cargarNotificaciones()
      } catch (error) {
        console.error("Error marcando como leída:", error)
      }
    }
  }

  async marcarTodasComoLeidas(): Promise<void> {
    try {
      await this.notificacionService.marcarTodasComoLeidas()
      await this.cargarNotificaciones()
    } catch (error) {
      console.error("Error marcando todas como leídas:", error)
    }
  }

  mostrarToast(notif: Notificacion): void {
    this.toasts.push(notif)
    setTimeout(() => {
      this.toasts = this.toasts.filter((t) => t.id !== notif.id)
    }, 5000)
  }

  cerrarToast(id: number): void {
    this.toasts = this.toasts.filter((t) => t.id !== id)
  }

  getIconoTipo(tipo: string): string {
    const iconos: any = {
      SUCCESS: "✓",
      ERROR: "✕",
      WARNING: "⚠",
      INFO: "ℹ",
    }
    return iconos[tipo] || "ℹ"
  }

  getTiempoTranscurrido(fecha: string): string {
    const now = new Date().getTime()
    const notifTime = new Date(fecha).getTime()
    const diff = now - notifTime

    const minutos = Math.floor(diff / 60000)
    if (minutos < 1) return "Ahora"
    if (minutos < 60) return `Hace ${minutos}m`

    const horas = Math.floor(minutos / 60)
    if (horas < 24) return `Hace ${horas}h`

    const dias = Math.floor(horas / 24)
    return `Hace ${dias}d`
  }
}
