import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import type { Testimonio } from "../../models/testimonio.model"

@Component({
  selector: "app-testimonials",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./testimonials.component.html",
  styleUrls: ["./testimonials.component.css"],
})
export class TestimonialsComponent {
  testimonios: Testimonio[] = [
    {
      id: 1,
      nombre: "María González",
      avatar: "M",
      comentario:
        "Compré un MacBook en perfecto estado. El proceso fue súper transparente y me llegó en 2 días. La verificación de ReVende me dio total confianza.",
      producto: "MacBook Pro",
      rating: 5,
    },
    {
      id: 2,
      nombre: "Carlos Ramírez",
      avatar: "C",
      comentario:
        "Vendí mi bicicleta en menos de una semana. La plataforma es muy fácil de usar y me sentí seguro durante todo el proceso.",
      producto: "Bicicleta Trek",
      rating: 5,
    },
    {
      id: 3,
      nombre: "Laura Martínez",
      avatar: "L",
      comentario:
        "Encontré exactamente lo que buscaba a un precio increíble. El vendedor fue muy profesional y la entrega fue rápida.",
      producto: "iPhone 13",
      rating: 5,
    },
  ]

  currentIndex = 0

  next(): void {
    this.currentIndex = (this.currentIndex + 1) % this.testimonios.length
  }

  prev(): void {
    this.currentIndex = (this.currentIndex - 1 + this.testimonios.length) % this.testimonios.length
  }

  goToSlide(index: number): void {
    this.currentIndex = index
  }

  getStars(rating: number): number[] {
    return Array(rating).fill(0)
  }
}
