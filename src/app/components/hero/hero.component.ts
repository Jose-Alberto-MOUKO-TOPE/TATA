import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"

@Component({
  selector: "app-hero",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./hero.component.html",
  styleUrls: ["./hero.component.css"],
})
export class HeroComponent {
  searchTerm = ""
  selectedCategory = "Todas las categorías"

  tendencias = ["iPhone", "MacBook", "Bicicleta", "Cámara", "Muebles"]

  buscar(): void {
    if (this.searchTerm.trim()) {
      console.log("Buscando:", this.searchTerm, "en", this.selectedCategory)
    }
  }

  buscarTendencia(tendencia: string): void {
    this.searchTerm = tendencia
    this.buscar()
  }
}
