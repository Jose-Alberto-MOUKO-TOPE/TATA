import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink, type Router } from "@angular/router"
import { FormsModule } from "@angular/forms"
import type { AuthService } from "../../services/auth.service"
import type { ActivatedRoute } from "@angular/router"

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.css"],
})
export class LoginComponent {
  email = ""
  password = ""
  errorMessage = ""
  isLoading = false
  infoMessage = ""

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params) => {
      if (params["message"]) {
        this.infoMessage = params["message"]
      }
    })
  }

  onSubmit(): void {
    if (!this.email || !this.password) {
      this.errorMessage = "Por favor completa todos los campos"
      return
    }

    this.isLoading = true
    this.errorMessage = ""

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (response) => {
        const rol = response.usuario.rol
        const returnUrl = this.route.snapshot.queryParams["returnUrl"]

        if (returnUrl) {
          this.router.navigateByUrl(returnUrl)
        } else if (rol === "VENDEDOR") {
          this.router.navigate(["/vendedor/dashboard"])
        } else if (rol === "ADMINISTRADOR") {
          this.router.navigate(["/admin/dashboard"])
        } else {
          this.router.navigate(["/"])
        }
      },
      error: (error) => {
        this.isLoading = false
        this.errorMessage = "Credenciales incorrectas. Por favor intenta de nuevo."
      },
    })
  }
}
