import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"

@Injectable({
  providedIn: "root",
})
export class CategoriaService {
  private apiUrl = "http://localhost:8080/api/categorias"

  constructor(private http: HttpClient) {}

  async obtenerTodas(): Promise<any[]> {
    return (await this.http.get<any[]>(this.apiUrl).toPromise()) || []
  }

  async obtenerPorId(id: number): Promise<any> {
    return (await this.http.get<any>(`${this.apiUrl}/${id}`).toPromise()) || null
  }

  async crear(categoria: any): Promise<any> {
    return await this.http.post<any>(this.apiUrl, categoria).toPromise()
  }

  async aprobar(id: number): Promise<any> {
    return await this.http.put<any>(`${this.apiUrl}/${id}/aprobar`, {}).toPromise()
  }

  async rechazar(id: number): Promise<any> {
    return await this.http.delete<any>(`${this.apiUrl}/${id}`).toPromise()
  }

  async rechazarConMotivo(id: number, datos: { motivo: string }): Promise<void> {
    await this.http.post<void>(`${this.apiUrl}/${id}/rechazar`, datos).toPromise()
  }
}
