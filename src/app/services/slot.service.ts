import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"

@Injectable({
  providedIn: "root",
})
export class SlotService {
  private apiUrl = "http://localhost:8080/api/slots"

  constructor(private http: HttpClient) {}

  async obtenerTodos(): Promise<any[]> {
    return (await this.http.get<any[]>(this.apiUrl).toPromise()) || []
  }

  async obtenerPorVendedor(vendedorId: number): Promise<any[]> {
    return (await this.http.get<any[]>(`${this.apiUrl}/vendedor/${vendedorId}`).toPromise()) || []
  }

  async configurar(config: any): Promise<any> {
    return await this.http.post<any>(this.apiUrl, config).toPromise()
  }

  async verificarDisponibilidad(vendedorId: number, categoriaId: number): Promise<any> {
    return await this.http.get<any>(`${this.apiUrl}/verificar/${vendedorId}/${categoriaId}`).toPromise()
  }
}
