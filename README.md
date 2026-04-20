# Supermarket SPA

Aplicacion web desarrollada con React como Single Page Application para administrar los modulos de productos, proveedores, usuarios y ventas del sistema de supermercado.

## Integrantes

- Jhon Cabeza

## Tecnologias

- React
- React Router DOM
- Axios
- Bootstrap

## Arquitectura

El proyecto esta organizado por capas simples:

- `src/components`: componentes reutilizables de interfaz y formularios.
- `src/pages`: vistas principales de cada modulo CRUD.
- `src/services`: integracion con la API REST mediante Axios.
- `src/hooks`: hooks reutilizables para carga de recursos.
- `src/utils`: funciones auxiliares de formato.

La SPA esta organizada por modulos y reutiliza servicios Axios, hooks y formularios para mantener la logica separada de la vista.

Cada modulo consume la API REST del backend, muestra tablas Bootstrap y permite operaciones CRUD sin recargar la pagina.

La aplicacion consume la API del backend mediante la variable `VITE_API_URL`.Usar por defecto `http://localhost:3000/api`.

## Ejecucion

1. Instalar dependencias:

```bash
npm install
```

2. Iniciar la aplicacion:

```bash
npm start
```

3. Crear un archivo `.env` con:

```env
VITE_API_URL=http://localhost:3000/api
```

La configuracion actual deja:

- Frontend: `http://localhost:5174`
- Backend: `http://localhost:3000`

## Modulos incluidos

- Productos: crear, listar, editar y eliminar.
- Proveedores: crear, listar, editar y eliminar.
- Usuarios: crear, listar, editar y eliminar.
- Ventas: crear, listar, editar y eliminar.
