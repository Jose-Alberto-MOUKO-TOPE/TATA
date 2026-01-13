import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"

export interface Usuario {
  id: number
  nombre: string
  email: string
  rol: "CLIENTE" | "VENDEDOR" | "ADMINISTRADOR"
  activo: boolean
  fechaRegistro: string
}

export interface Vendedor extends Usuario {
  cantidadProductos: number
  cantidadArticulos: number
  slotsDisponibles: number
  slotsUsados: number
}

@Injectable({
  providedIn: "root",
})
export class UsuarioService {
  private apiUrl = "http://localhost:8080/api/usuarios"

  constructor(private http: HttpClient) {}

  async obtenerTodos(): Promise<Usuario[]> {
    return (await this.http.get<Usuario[]>(`${this.apiUrl}`).toPromise()) || []
  }

  async obtenerVendedores(): Promise<Vendedor[]> {
    return (await this.http.get<Vendedor[]>(`${this.apiUrl}/vendedores`).toPromise()) || []
  }

  async obtenerPorId(id: number): Promise<Usuario | null> {
    return (await this.http.get<Usuario>(`${this.apiUrl}/${id}`).toPromise()) || null
  }

  async activarUsuario(id: number): Promise<void> {
    await this.http.put<void>(`${this.apiUrl}/${id}/activar`, {}).toPromise()
  }

  async desactivarUsuario(id: number): Promise<void> {
    await this.http.put<void>(`${this.apiUrl}/${id}/desactivar`, {}).toPromise()
  }

  async eliminarUsuario(id: number): Promise<void> {
    await this.http.delete<void>(`${this.apiUrl}/${id}`).toPromise()
  }
}
