import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"

export interface Notificacion {
  id: number
  tipo: "INFO" | "WARNING" | "ERROR" | "SUCCESS"
  mensaje: string
  leida: boolean
  fechaCreacion: string
}

@Injectable({
  providedIn: "root",
})
export class NotificacionService {
  private apiUrl = "http://localhost:8080/api/notificaciones"
  private notificacionCallbacks: Array<(notif: Notificacion) => void> = []

  constructor(private http: HttpClient) {}

  onNotificacion(callback: (notif: Notificacion) => void): void {
    this.notificacionCallbacks.push(callback)
  }

  removeNotificacionCallback(callback: (notif: Notificacion) => void): void {
    const index = this.notificacionCallbacks.indexOf(callback)
    if (index > -1) {
      this.notificacionCallbacks.splice(index, 1)
    }
  }

  async obtenerNotificaciones(): Promise<Notificacion[]> {
    return (await this.http.get<Notificacion[]>(`${this.apiUrl}`).toPromise()) || []
  }

  async obtenerNoLeidas(): Promise<Notificacion[]> {
    return (await this.http.get<Notificacion[]>(`${this.apiUrl}/no-leidas`).toPromise()) || []
  }

  async marcarComoLeida(id: number): Promise<void> {
    await this.http.put<void>(`${this.apiUrl}/${id}/leer`, {}).toPromise()
  }

  async marcarTodasComoLeidas(): Promise<void> {
    await this.http.put<void>(`${this.apiUrl}/leer-todas`, {}).toPromise()
  }

  mostrarNotificacion(notificacion: Notificacion): void {
    this.notificacionCallbacks.forEach((callback) => callback(notificacion))
  }

  crearNotificacion(tipo: string, mensaje: string): void {
    const notif: Notificacion = {
      id: Date.now(),
      tipo: tipo as any,
      mensaje,
      leida: false,
      fechaCreacion: new Date().toISOString(),
    }
    this.mostrarNotificacion(notif)
  }
}
