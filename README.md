# ReVende - Frontend Angular 17

Frontend del proyecto e-commerce ReVende para compraventa de artículos de segunda mano, implementado con Angular 17 y CSS puro.

## Características

- **Angular 17 Standalone Components**: Arquitectura moderna sin módulos
- **CSS Puro**: Sin frameworks CSS (no Tailwind), estilos personalizados minimalistas
- **Responsive Design**: Adaptado a móvil, tablet y desktop
- **Sistema de Autenticación**: Login, registro con roles (Cliente, Vendedor, Administrador)
- **Panel de Vendedor**: Gestión de productos, artículos y sistema de slots
- **Panel de Administrador**: Aprobación de categorías, productos, gestión de usuarios y configuración de slots
- **Sistema de Notificaciones**: Notificaciones en tiempo real con toasts y panel de notificaciones
- **Guards de Protección**: Rutas protegidas por autenticación y roles
- **Preparado para Backend**: Servicios HTTP configurados para conectarse con API Spring Boot

## Tecnologías

- Angular 17
- TypeScript 5.4
- CSS3 (sin frameworks)
- RxJS 7.8
- Google Fonts (Inter)

## Estructura del Proyecto

```
src/
├── app/
│   ├── components/          # Componentes reutilizables
│   │   ├── header/         # Header con navegación y notificaciones
│   │   ├── hero/           # Sección hero con buscador
│   │   ├── categories/     # Grid de categorías
│   │   ├── products/       # Lista de productos
│   │   ├── testimonials/   # Carrusel de testimonios
│   │   ├── footer/         # Footer con enlaces
│   │   └── notificaciones/ # Sistema de notificaciones
│   ├── pages/              # Páginas de la aplicación
│   │   ├── home/
│   │   ├── login/
│   │   ├── registro/
│   │   ├── producto-detalle/
│   │   ├── carrito/
│   │   ├── vendedor-dashboard/
│   │   └── admin-dashboard/
│   ├── models/             # Interfaces TypeScript
│   │   ├── categoria.model.ts
│   │   ├── producto.model.ts
│   │   └── usuario.model.ts
│   ├── services/           # Servicios HTTP
│   │   ├── auth.service.ts
│   │   ├── producto.service.ts
│   │   ├── categoria.service.ts
│   │   ├── articulo.service.ts
│   │   ├── usuario.service.ts
│   │   ├── notificacion.service.ts
│   │   ├── carrito.service.ts
│   │   └── slot.service.ts
│   ├── guards/             # Guards de protección
│   │   ├── auth.guard.ts
│   │   └── role.guard.ts
│   └── app.routes.ts       # Configuración de rutas
├── styles.css              # Estilos globales
└── index.html
```

## Instalación

1. **Clonar el repositorio**
```bash
git clone <tu-repositorio>
cd revende-frontend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar Backend URL**

Los servicios están configurados para `http://localhost:8080/api`. Si tu backend usa otra URL, edita los servicios en `src/app/services/`.

4. **Ejecutar en desarrollo**
```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200`

## Conexión con Backend

Los servicios están configurados para conectarse con el backend Spring Boot:

### Endpoints principales:
- **Auth**: `/api/auth/login`, `/api/auth/registro`
- **Productos**: `/api/productos`, `/api/productos/{id}/aprobar`, `/api/productos/{id}/rechazar`
- **Categorías**: `/api/categorias`, `/api/categorias/{id}/aprobar`
- **Artículos**: `/api/articulos`, `/api/articulos/{id}/publicar`
- **Usuarios**: `/api/usuarios/vendedores`
- **Slots**: `/api/slots/configurar`
- **Notificaciones**: `/api/notificaciones`, `/api/notificaciones/no-leidas`

Asegúrate de que tu backend Spring Boot esté corriendo en `http://localhost:8080` antes de usar la aplicación.

## Funcionalidades del Sistema

### Sistema de Roles

#### Cliente
- Navegar catálogo de productos
- Ver detalles de productos
- Agregar productos al carrito (requiere autenticación)
- Realizar compras

#### Vendedor
- Crear productos (quedan en estado PENDIENTE)
- Ver lista de productos propios
- Publicar artículos usando sistema de slots
- Recibir notificaciones cuando productos son aprobados/rechazados
- Ver slots disponibles y usados por categoría

#### Administrador
- Aprobar/rechazar categorías con motivo
- Aprobar/rechazar productos con motivo (notifica al vendedor)
- Configurar slots por categoría
- Gestionar vendedores (activar/desactivar)
- Ver estadísticas de la plataforma

### Sistema de Slots

El sistema de slots controla cuántos artículos puede publicar un vendedor por categoría:

- Admin configura slots por categoría (ej: 5 slots para Electrónica)
- Vendedor consume un slot al publicar un artículo
- Si alcanza el límite, recibe notificación y no puede publicar más
- Al vender un artículo, se libera automáticamente un slot

### Sistema de Notificaciones

- **Notificaciones en tiempo real**: Aparecen como toasts en la esquina superior derecha
- **Panel de notificaciones**: Accesible desde el header (campana con badge)
- **Tipos de notificaciones**:
  - SUCCESS: Producto aprobado, slot liberado
  - ERROR: Producto rechazado, límite de slots alcanzado
  - WARNING: Artículo despublicado
  - INFO: Información general

### Protección de Rutas

- Rutas públicas: Home, Login, Registro, Explorar productos
- Rutas protegidas por autenticación: Carrito, Perfil
- Rutas protegidas por rol:
  - `/vendedor/dashboard` - Solo vendedores
  - `/admin/dashboard` - Solo administradores

## Componentes Principales

### Header
- Navegación sticky con logo ReVende
- Sistema de notificaciones integrado (solo usuarios autenticados)
- Carrito de compras con badge
- Menú de usuario con acceso a dashboard según rol
- Responsive con menú hamburguesa

### Login y Registro
- Formularios con validación
- Selector de rol en registro (Cliente, Vendedor)
- Mensaje informativo cuando usuario no autenticado intenta comprar
- Redirección según rol después de login

### Panel de Vendedor
- Vista de productos propios con estados (PENDIENTE, APROBADO, RECHAZADO)
- Vista de artículos publicados
- Sistema visual de slots con barra de progreso
- Formulario para crear nuevos productos
- Notificaciones cuando se rechaza un producto o se alcanzan límites

### Panel de Administrador
- Tab de Categorías: Aprobar/rechazar con motivo
- Tab de Productos: Aprobar/rechazar con motivo (notifica al vendedor)
- Tab de Slots: Configurar cantidad de slots por categoría
- Tab de Usuarios: Gestionar vendedores (activar/desactivar)
- Modal para ingresar motivo de rechazo

## Personalización de Estilos

Los colores principales están definidos en `src/styles.css`:

```css
:root {
  --primary-blue: #2563eb;
  --text-primary: #1e293b;
  --text-secondary: #64748b;
  --bg-white: #ffffff;
  --bg-gray: #f8fafc;
}
```

Todos los estilos son CSS puro, sin Tailwind ni otros frameworks.

## Build para Producción

```bash
npm run build
```

Los archivos compilados estarán en `dist/revende-frontend/`

## Integración con Backend Spring Boot

Este frontend está diseñado para trabajar con el backend TATA E-Commerce desarrollado en Spring Boot. Asegúrate de:

1. Tener el backend corriendo en `http://localhost:8080`
2. Configurar CORS en el backend para permitir peticiones desde `http://localhost:4200`
3. Las entidades del backend incluyen: Usuario, Cliente, Vendedor, Administrador, Categoria, Producto, Articulo, SlotConfig, PublicacionAgrupada

## Flujo de Trabajo

### Para Vendedores:
1. Registrarse como Vendedor
2. Crear productos (quedan PENDIENTES)
3. Esperar aprobación del administrador
4. Una vez aprobado, publicar artículos (consume slots)
5. Recibir notificación si el producto es rechazado

### Para Administradores:
1. Revisar categorías pendientes y aprobar/rechazar
2. Revisar productos pendientes y aprobar/rechazar con motivo
3. Configurar slots por categoría para controlar publicaciones
4. Gestionar vendedores (activar/desactivar cuentas)

### Para Clientes:
1. Navegar el catálogo
2. Iniciar sesión para agregar al carrito
3. Realizar compra (libera slot del vendedor)

## Próximos Pasos

1. **Sistema de Pagos**: Integrar pasarela de pagos
2. **Chat en Vivo**: Comunicación entre comprador y vendedor
3. **Sistema de Valoraciones**: Calificar vendedores y productos
4. **Búsqueda Avanzada**: Filtros por precio, estado, ubicación
5. **Galería de Imágenes**: Múltiples fotos por artículo
6. **Favoritos**: Sistema de productos favoritos

## Licencia

Este proyecto es parte del sistema TATA E-Commerce.

---

**Desarrollado con Angular 17 y CSS puro** | **Backend: Spring Boot** | **Base de datos: MySQL**
