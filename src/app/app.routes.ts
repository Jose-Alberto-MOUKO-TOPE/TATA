import type { Routes } from "@angular/router"
import { HomeComponent } from "./pages/home/home.component"
import { LoginComponent } from "./pages/login/login.component"
import { RegistroComponent } from "./pages/registro/registro.component"
import { VendedorDashboardComponent } from "./pages/vendedor-dashboard/vendedor-dashboard.component"
import { AdminDashboardComponent } from "./pages/admin-dashboard/admin-dashboard.component"
import { authGuard } from "./guards/auth.guard"
import { roleGuard } from "./guards/role.guard"
import { ProductoDetalleComponent } from "./pages/producto-detalle/producto-detalle.component"
import { CarritoComponent } from "./pages/carrito/carrito.component"

export const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: "login", component: LoginComponent },
  { path: "registro", component: RegistroComponent },
  {
    path: "vendedor/dashboard",
    component: VendedorDashboardComponent,
    canActivate: [authGuard, roleGuard("VENDEDOR")],
  },
  {
    path: "admin/dashboard",
    component: AdminDashboardComponent,
    canActivate: [authGuard, roleGuard("ADMINISTRADOR")],
  },
  {
    path: "producto/:id",
    component: ProductoDetalleComponent,
  },
  {
    path: "carrito",
    component: CarritoComponent,
    canActivate: [authGuard],
  },
  { path: "**", redirectTo: "" },
]
