# API de tareas (Node + Express)

    npm install
    npm run dev     # requiere un archivo .env con PORT=3000

| Método | Ruta | Descripción |
|---|---|---|
| GET | /tareas | Consultar todas |
| GET | /tareas/:id | Consultar por ID |
| POST | /tareas | Registrar (body: `{"titulo":"..."}`, completada = false) |
| PATCH | /tareas/:id | Actualizar (body: `titulo`, `completada`) |
| DELETE | /tareas/:id | Eliminar |

Los IDs los genera un contador que solo incrementa, por lo que un ID eliminado nunca se reutiliza.
