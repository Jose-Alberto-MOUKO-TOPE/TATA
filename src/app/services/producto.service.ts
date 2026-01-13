import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"
import type { Producto } from "../models/producto.model"

@Injectable({
  providedIn: "root",
})
export class ProductoService {
  private apiUrl = "http://localhost:8080/api/productos"

  constructor(private http: HttpClient) {}

  async getProductos(): Promise<Producto[]> {
    return (await this.http.get<Producto[]>(this.apiUrl).toPromise()) || []
  }

  async obtenerProductoPorId(id: number): Promise<Producto | null> {
    return (await this.http.get<Producto>(`${this.apiUrl}/${id}`).toPromise()) || null
  }

  async getProductosPorCategoria(categoria: string): Promise<Producto[]> {
    return (await this.http.get<Producto[]>(`${this.apiUrl}/categoria/${categoria}`).toPromise()) || []
  }

  async buscarProductos(termino: string): Promise<Producto[]> {
    return (await this.http.get<Producto[]>(`${this.apiUrl}/buscar?q=${termino}`).toPromise()) || []
  }

  async obtenerTodos(): Promise<any[]> {
    return (await this.http.get<any[]>(`${this.apiUrl}/admin/todos`).toPromise()) || []
  }

  async aprobar(id: number): Promise<void> {
    await this.http.put<void>(`${this.apiUrl}/${id}/aprobar`, {}).toPromise()
  }

  async rechazar(id: number): Promise<void> {
    await this.http.delete<void>(`${this.apiUrl}/${id}`).toPromise()
  }

  async rechazarConMotivo(id: number, datos: { motivo: string }): Promise<void> {
    await this.http.post<void>(`${this.apiUrl}/${id}/rechazar`, datos).toPromise()
  }
}
