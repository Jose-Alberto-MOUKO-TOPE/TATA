import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

export interface Notificacion {
  id?: number;
  titulo: string;
  mensaje: string;
  tipo: 'SUCCESS' | 'ERROR' | 'WARNING' | 'INFO';
  fecha: Date;
  leida: boolean;
  usuarioId: number;
  enlace?: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificacionService {
  private apiUrl = 'http://localhost:8080/api/notificaciones';
  private notificacionesSubject = new BehaviorSubject<Notificacion[]>([]);

  constructor(private http: HttpClient) {
    this.cargarNotificaciones();
  }

  // Obtener notificaciones del backend
  cargarNotificaciones(): void {
    this.http.get<Notificacion[]>(this.apiUrl).subscribe(
      notificaciones => this.notificacionesSubject.next(notificaciones)
    );
  }

  // Obtener notificaciones no leídas
  getNotificacionesNoLeidas(): Observable<Notificacion[]> {
    return this.http.get<Notificacion[]>(`${this.apiUrl}/no-leidas`);
  }

  // Marcar notificación como leída
  marcarComoLeida(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/leer`, {});
  }

  // Crear nueva notificación
  crearNotificacion(notificacion: Omit<Notificacion, 'id' | 'fecha' | 'leida'>): Observable<Notificacion> {
    const nuevaNotificacion: Notificacion = {
      ...notificacion,
      fecha: new Date(),
      leida: false
    };
    return this.http.post<Notificacion>(this.apiUrl, nuevaNotificacion);
  }
}
