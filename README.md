# Ecommerce de montacargas

Aplicación web en desarrollo para la venta de montacargas, creada con React y Vite.

## Estado actual

La interfaz actual incluye:

- Encabezado con logo, navegación e iconos.
- Menú con las secciones Montacargas, Servicios, Sobre nosotros y Contacto.
- Iconos de búsqueda, perfil y carrito mediante `react-icons`.
- Título de bienvenida.
- Diseño responsive adaptable a celulares y dispositivos medianos.

El catálogo de productos, el carrito y las demás funcionalidades del ecommerce todavía no están implementados.

## Tecnologías

- React 19
- Vite 8
- JavaScript con módulos ES
- CSS3
- React Icons
- ESLint

## Requisitos

- Node.js
- npm

## Instalación y ejecución

Desde la carpeta del proyecto:

```bash
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir la aplicación en el navegador.

## Comandos disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Genera la versión de producción en dist/
npm run preview  # Sirve localmente la versión de producción
npm run lint     # Ejecuta ESLint
```

## Estructura del proyecto

```text
src/
├── App.jsx
├── App.css
├── index.css
├── main.jsx
└── components/
    ├── Header.jsx
    ├── NavBar.jsx
    └── IconsContainer.jsx
```

## Componentes principales

- `App.jsx`: componente principal y estructura de la página.
- `Header.jsx`: muestra el encabezado de la aplicación.
- `NavBar.jsx`: contiene el menú de navegación.
- `IconsContainer.jsx`: contiene los iconos de búsqueda, usuario y carrito.
- `App.css`: contiene los estilos principales, variables de color y estilos responsive.

## Paleta de colores

- Gris claro: `#e7e7e7`
- Azul oscuro: `#16324f`
- Amarillo: `#ffc928`
- Rojo: `#d62828`

## Logo

El componente `Header.jsx` intenta cargar la imagen `logo.png`. Debes colocar el archivo del logo en la carpeta `public/` o actualizar la ruta usada en el atributo `src`.
