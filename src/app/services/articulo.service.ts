import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"

export interface Articulo {
  id: number
  producto: any
  precio: number
  condicion: string
  descripcion: string
  imagenes: string[]
  estado: "DISPONIBLE" | "RESERVADO" | "VENDIDO"
  fechaPublicacion: string
  vendedor: any
}

@Injectable({
  providedIn: "root",
})
export class ArticuloService {
  private apiUrl = "http://localhost:8080/api/articulos"

  constructor(private http: HttpClient) {}

  async obtenerTodos(): Promise<Articulo[]> {
    return (await this.http.get<Articulo[]>(`${this.apiUrl}`).toPromise()) || []
  }

  async obtenerPorId(id: number): Promise<Articulo | null> {
    return (await this.http.get<Articulo>(`${this.apiUrl}/${id}`).toPromise()) || null
  }

  async crear(articulo: any): Promise<Articulo | null> {
    return (await this.http.post<Articulo>(`${this.apiUrl}`, articulo).toPromise()) || null
  }

  async actualizar(id: number, articulo: any): Promise<Articulo | null> {
    return (await this.http.put<Articulo>(`${this.apiUrl}/${id}`, articulo).toPromise()) || null
  }

  async eliminar(id: number): Promise<void> {
    await this.http.delete<void>(`${this.apiUrl}/${id}`).toPromise()
  }

  async obtenerMisArticulos(): Promise<Articulo[]> {
    return (await this.http.get<Articulo[]>(`${this.apiUrl}/mis-articulos`).toPromise()) || []
  }

  async publicar(articuloId: number): Promise<void> {
    await this.http.post<void>(`${this.apiUrl}/${articuloId}/publicar`, {}).toPromise()
  }

  async despublicar(articuloId: number): Promise<void> {
    await this.http.post<void>(`${this.apiUrl}/${articuloId}/despublicar`, {}).toPromise()
  }
}
