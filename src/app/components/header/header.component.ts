import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink, type Router } from "@angular/router"
import type { AuthService } from "../../services/auth.service"
import { NotificacionesComponent } from "../notificaciones/notificaciones.component"

@Component({
  selector: "app-header",
  standalone: true,
  imports: [CommonModule, RouterLink, NotificacionesComponent],
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.css"],
})
export class HeaderComponent {
  menuOpen = false
  currentUser$ = this.authService.currentUser$

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  cerrarSesion(): void {
    this.authService.logout()
    this.router.navigate(["/"])
  }

  irADashboard(usuario: any): void {
    if (usuario.rol === "VENDEDOR") {
      this.router.navigate(["/vendedor/dashboard"])
    } else if (usuario.rol === "ADMIN") {
      this.router.navigate(["/admin/dashboard"])
    }
  }
}
