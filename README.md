# E-Commerce Frontend

Componente frontend desarrollado con React para el sistema e-commerce con arquitectura de microservicios.

## Tecnologias
- React 18, Axios, React Router DOM v6, Testing Library + Jest

## Requisitos
- Node.js >= 16.x, npm >= 8.x

## Instalacion
```bash
npm install
```

## Variables de entorno
Crear `.env`:
```
REACT_APP_BFF_URL=http://localhost:8080
```

## Ejecucion
```bash
npm start        # Desarrollo (puerto 3000)
npm run build    # Build produccion
```

## Pruebas
```bash
npm test                  # Pruebas en modo watch
npm run test:coverage     # Con reporte de cobertura
```
Reporte HTML: `coverage/lcov-report/index.html`

## Estructura
```
src/
  components/
    ProductoList.jsx      # Catalogo y gestion de productos
    CarritoCompras.jsx    # Carrito y creacion de pedidos
  services/
    api.js                # Cliente HTTP hacia el BFF
  tests/
    ProductoList.test.js
    CarritoCompras.test.js
```
