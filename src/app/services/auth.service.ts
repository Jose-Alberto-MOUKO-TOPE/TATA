import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"

interface LoginCredentials {
  email: string
  password: string
}

interface AuthResponse {
  token: string
  usuario: any
}

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private apiUrl = "http://localhost:8080/api/auth"
  private currentUser: any = null
  private userChangeCallbacks: Array<(user: any) => void> = []

  constructor(private http: HttpClient) {
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      this.currentUser = JSON.parse(storedUser)
    }
  }

  onUserChange(callback: (user: any) => void): void {
    this.userChangeCallbacks.push(callback)
    callback(this.currentUser) // Emitir valor actual inmediatamente
  }

  removeUserChangeCallback(callback: (user: any) => void): void {
    const index = this.userChangeCallbacks.indexOf(callback)
    if (index > -1) {
      this.userChangeCallbacks.splice(index, 1)
    }
  }

  private notifyUserChange(): void {
    this.userChangeCallbacks.forEach((callback) => callback(this.currentUser))
  }

  getCurrentUser(): any {
    return this.currentUser
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).toPromise()
    if (response) {
      localStorage.setItem("token", response.token)
      localStorage.setItem("currentUser", JSON.stringify(response.usuario))
      this.currentUser = response.usuario
      this.notifyUserChange()
      return response
    }
    throw new Error("Error en login")
  }

  logout(): void {
    localStorage.removeItem("token")
    localStorage.removeItem("currentUser")
    this.currentUser = null
    this.notifyUserChange()
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem("token")
  }

  getToken(): string | null {
    return localStorage.getItem("token")
  }
}
