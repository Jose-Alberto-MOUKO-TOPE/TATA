import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink, type Router } from "@angular/router"
import { FormsModule } from "@angular/forms"
import type { HttpClient } from "@angular/common/http"

@Component({
  selector: "app-registro",
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: "./registro.component.html",
  styleUrls: ["./registro.component.css"],
})
export class RegistroComponent {
  nombre = ""
  email = ""
  password = ""
  confirmPassword = ""
  rol: "CLIENTE" | "VENDEDOR" = "CLIENTE"

  errorMessage = ""
  isLoading = false

  private apiUrl = "http://localhost:8080/api"

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  onSubmit(): void {
    // Validaciones
    if (!this.nombre || !this.email || !this.password || !this.confirmPassword) {
      this.errorMessage = "Por favor completa todos los campos"
      return
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = "Las contraseñas no coinciden"
      return
    }

    if (this.password.length < 6) {
      this.errorMessage = "La contraseña debe tener al menos 6 caracteres"
      return
    }

    this.isLoading = true
    this.errorMessage = ""

    const endpoint = this.rol === "VENDEDOR" ? "/vendedores" : "/clientes"
    const payload = {
      nombre: this.nombre,
      email: this.email,
      password: this.password,
      rol: this.rol,
    }

    this.http.post(`${this.apiUrl}${endpoint}`, payload).subscribe({
      next: () => {
        this.router.navigate(["/login"], {
          queryParams: { registered: "true" },
        })
      },
      error: (error) => {
        this.isLoading = false
        this.errorMessage = error.error?.message || "Error al registrar. Por favor intenta de nuevo."
        console.error("[v0] Registration error:", error)
      },
    })
  }
}
