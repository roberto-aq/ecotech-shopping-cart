# EcoTech Hub - Carrito de Compras 🛒

Proyecto de comercio electrónico desarrollado con React, TypeScript y Zustand para la gestión de estado. Presenta una interfaz moderna y responsiva para una tienda de accesorios tecnológicos sostenibles.

## 🚀 Características Principales

- **Gestión de Estado Global**: Utiliza [Zustand](https://github.com/pmndrs/zustand) para un manejo eficiente y sencillo del estado del carrito.
- **Carrito Persistente**: Los artículos del carrito se guardan en `localStorage` para no perder la selección al recargar la página.
- **Diseño Moderno y Responsivo**: Estilizado con [Tailwind CSS](https://tailwindcss.com/) para una experiencia de usuario fluida en todos los dispositivos.
- **Modo Oscuro**: Soporte nativo para tema oscuro.
- **Sistema de Notificaciones**: Integración con `react-hot-toast` para feedback visual instantáneo al usuario.
- **Tipado Estricto**: Desarrollado integramente con TypeScript para mayor robustez y mantenibilidad.

## 🛠️ Tecnologías Utilizadas

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS 4
- **Estado**: Zustand + Middleware (Persist)
- **Iconos**: React Icons (Material Design, BoxIcons, etc.)
- **Notificaciones**: React Hot Toast

## 📦 Instalación y Uso

1.  **Clonar el repositorio**:

    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd carrito-compras-zustand
    ```

2.  **Instalar dependencias**:

    ```bash
    npm install
    ```

3.  **Iniciar servidor de desarrollo**:

    ```bash
    npm run dev
    ```

4.  **Construir para producción**:
    ```bash
    npm run build
    ```

## 📂 Estructura del Proyecto

- `src/components`: Componentes reutilizables de UI (Header, Footer, CartDrawer, ProductCard, etc.).
- `src/store`: Configuración del store global con Zustand (`cartStore.ts`).
- `src/data`: Datos simulados de productos (`index.ts`).
- `src/types`: Definiciones de interfaces y tipos TypeScript (`index.ts`).
- `src/utils`: Funciones de utilidad como formateo de moneda.

---

Proyecto realizado como práctica de React Avanzado con gestión de estado moderna.
