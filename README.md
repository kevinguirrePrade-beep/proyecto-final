# 📦 StockFlow - Sistema de Gestión de Inventario y Pedidos

StockFlow es una aplicación web full-stack para la gestión de inventario, productos y pedidos, con autenticación basada en JWT y control de roles (ADMIN / OPERATOR). El proyecto está desarrollado con **Node.js, Express, Prisma y SQLite en el backend**, y **React con TypeScript y Vite en el frontend**, ofreciendo una experiencia moderna, segura y escalable.

---

## 🚀 Tecnologías utilizadas

### Backend
- **Node.js** + **Express** – Servidor y API REST.
- **TypeScript** – Tipado estático y robustez.
- **Prisma ORM** – Manejo de base de datos con migraciones y cliente type-safe.
- **SQLite** – Base de datos ligera (fácilmente intercambiable por PostgreSQL).
- **JWT (jsonwebtoken)** – Autenticación y autorización.
- **bcryptjs** – Hash de contraseñas.
- **Zod** – Validación de datos en las peticiones.

### Frontend
- **React 18** – Interfaz de usuario declarativa.
- **TypeScript** – Tipado seguro en todo el código.
- **Vite** – Servidor de desarrollo rápido y construcción optimizada.
- **React Router DOM** – Enrutamiento con rutas protegidas.
- **Axios** – Cliente HTTP para consumir la API.
- **CSS puro** (sin frameworks) – Estilos limpios y responsivos.

---

## 📁 Estructura del proyecto

stockflow/
├── backend/ # Servidor Node.js + Express + Prisma
│ ├── src/
│ │ ├── controllers/ # Auth, Order, Product
│ │ ├── services/ # Lógica de negocio
│ │ ├── routes/ # Definición de endpoints
│ │ ├── middlewares/ # Autenticación, roles, validación, errores
│ │ ├── utils/ # AppError (manejo de errores)
│ │ ├── types/ # Tipos extendidos (AuthRequest)
│ │ ├── app.ts # Configuración de Express
│ │ └── server.ts # Punto de entrada
│ ├── prisma/
│ │ ├── schema.prisma # Modelos de datos
│ │ └── seed.ts # Datos de prueba
│ ├── .env # Variables de entorno
│ ├── package.json
│ └── tsconfig.json
│
└── frontend/ # Cliente React + Vite + TypeScript
├── src/
│ ├── api/ # Cliente Axios y llamadas a endpoints
│ ├── components/ # Componentes reutilizables y páginas
│ │ ├── common/ # Navbar, Layouts, ProtectedRoute
│ │ ├── auth/ # Login, Register
│ │ ├── products/ # Listado, formulario, bajo stock
│ │ └── orders/ # Listado, detalle, creación
│ ├── context/ # AuthContext (autenticación global)
│ ├── hooks/ # Hooks personalizados (useAuth)
│ ├── types/ # Definiciones de tipos
│ ├── App.tsx # Configuración de rutas
│ ├── main.tsx # Punto de entrada de React
│ └── index.css # Estilos globales
├── .env # Variables de entorno (VITE_API_URL)
├── package.json
├── tsconfig.json
└── vite.config.ts
text


---

## ⚙️ Instalación y configuración

### Requisitos previos
- Node.js (v18 o superior)
- npm o yarn

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/stockflow.git
cd stockflow

2. Configurar el backend
bash

cd backend
npm install

Crea el archivo .env en backend/ con:
env

DATABASE_URL="file:./dev.db"
JWT_SECRET="unaClaveSecretaMuyFuerte"
PORT=3000

Genera el cliente de Prisma y ejecuta las migraciones:
bash

npx prisma generate
npx prisma migrate dev --name init

(Opcional) Carga datos de prueba:
bash

npm run prisma:seed

Inicia el servidor en modo desarrollo:
bash

npm run dev

El backend estará disponible en http://localhost:3000.
3. Configurar el frontend
bash

cd ../frontend
npm install

Crea el archivo .env en frontend/ con:
env

VITE_API_URL=http://localhost:3000/api

Inicia el servidor de desarrollo:
bash

npm run dev

El frontend estará disponible en http://localhost:5173.
🔐 Credenciales de prueba (seed)
Rol	Email	Contraseña
ADMIN	admin@stockflow.com	admin123
OPERATOR	oper@stockflow.com	oper123
📌 Funcionalidades principales
Autenticación y autorización

    Registro e inicio de sesión con JWT.

    Rutas protegidas según rol (ADMIN / OPERATOR).

    Persistencia de sesión con localStorage.

Gestión de productos (solo ADMIN)

    Listar todos los productos.

    Crear, editar y eliminar productos.

    Reporte de productos con bajo stock.

Gestión de pedidos

    Crear pedidos con selección de productos y cantidades.

    Listar todos los pedidos (con filtros opcionales).

    Ver detalle de un pedido con sus productos y total.

    Cambiar estado del pedido: PENDING → DISPATCHED / CANCELLED.

    Eliminar pedido: solo el ADMIN o el operador que creó el pedido pueden eliminarlo (y solo si está en estado PENDING).

📡 Endpoints principales (API)

Todos los endpoints (excepto /auth/register y /auth/login) requieren autenticación mediante token JWT en el header:
text

Authorization: Bearer <token>

Autenticación

    POST /api/auth/register – Registrar nuevo usuario.

    POST /api/auth/login – Iniciar sesión.

Productos

    GET /api/products – Listar productos (filtro opcional por categoryId).

    GET /api/products/categories – Listar categorías.

    GET /api/products/low-stock – Reporte de bajo stock (solo ADMIN).

    POST /api/products – Crear producto (solo ADMIN).

    PUT /api/products/:id – Actualizar producto (solo ADMIN).

    DELETE /api/products/:id – Eliminar producto (solo ADMIN).

Pedidos

    GET /api/orders – Listar todos los pedidos (filtros opcionales: status, operatorId).

    GET /api/orders/:id – Obtener pedido por ID.

    POST /api/orders – Crear pedido.

    PATCH /api/orders/:id/status – Actualizar estado.

    DELETE /api/orders/:id – Eliminar pedido (solo ADMIN o propietario).

🛠️ Scripts disponibles
Backend
Comando	Descripción
npm run dev	Inicia el servidor con recarga automática (ts-node-dev)
npm run build	Compila TypeScript a dist/
npm start	Ejecuta el servidor compilado
npm run prisma:generate	Genera el cliente Prisma
npm run prisma:migrate	Crea y aplica migraciones
npm run prisma:seed	Carga datos de prueba
Frontend
Comando	Descripción
npm run dev	Inicia Vite en modo desarrollo
npm run build	Compila para producción
npm run preview	Previsualiza el build
🧪 Pruebas con Postman / Insomnia

Puedes importar la colección de endpoints desde el archivo StockFlow.postman_collection.json (si lo deseas, se puede generar fácilmente). Asegúrate de incluir el token JWT en las peticiones protegidas.
📝 Decisiones técnicas importantes

    Prisma ORM elegido por su facilidad de uso, tipado seguro y soporte nativo para migraciones.

    SQLite como base de datos para desarrollo (fácil de cambiar a PostgreSQL en producción).

    Zod para validación de datos, manteniendo la seguridad en los endpoints.

    Context API + useAuth para gestionar la autenticación en el frontend.

    CSS puro en lugar de Tailwind o CSS-in-JS, para mantener un control total y evitar dependencias externas.

🔮 Posibles mejoras futuras

    Paginación en listados de productos y pedidos.

    Filtros avanzados (por rango de fechas, precio, etc.).

    Notificaciones en tiempo real (WebSockets) para cambios de estado.

    Dashboard con gráficos de métricas (ventas, stock, etc.).

    Integración con pasarelas de pago.

    Despliegue en la nube (Render, Vercel, Railway).

👥 Autores

    Kevin Guirre – Desarrollo full-stack.
