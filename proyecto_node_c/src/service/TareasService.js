import { Router } from "express"; //para crear un conjunto de servicios

const TareasRouter = Router();

// "Base de datos" en memoria
const tareas = [
    {
        id: 1,
        titulo: "tarea1",
        completada: false
    }
];

// Generación de IDs: contador que solo incrementa, iniciando después del
// id más alto existente. Así un id eliminado nunca se reutiliza ni se duplica.
let ultimoId = tareas.reduce((max, t) => Math.max(max, t.id), 0);
const generarId = () => ++ultimoId;

// ---------- Validaciones ----------

// El id debe ser un entero positivo (rechaza "abc", "1.5", "-3", "2abc")
const esIdValido = (valor) => /^[1-9]\d*$/.test(String(valor));

const esTituloValido = (titulo) =>
    typeof titulo === "string" && titulo.trim() !== "";

// Middleware: valida el formato del :id y que la tarea exista.
// Deja la tarea en req.tarea para que la usen los handlers.
const validarTarea = (req, res, next) => {
    const { id } = req.params;

    if (!esIdValido(id)) {
        return res.status(400).json({ message: "el id debe ser un número entero positivo" });
    }

    const tarea = tareas.find(t => t.id === Number(id));
    if (!tarea) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }

    req.tarea = tarea;
    next();
};

// ---------- Servicios ----------

// Consultar todas las tareas
TareasRouter.get("/", (req, res) => {
    res.status(200).json(tareas);
});

// Consultar una tarea por ID
TareasRouter.get("/:id", validarTarea, (req, res) => {
    res.status(200).json(req.tarea);
});

// Registrar una tarea (solo recibe el titulo, completada = false por default)
TareasRouter.post("/", (req, res) => {
    const { titulo } = req.body ?? {};

    if (titulo === undefined || titulo === null || titulo === "") {
        return res.status(400).json({ message: "el titulo es obligatorio" });
    }
    if (!esTituloValido(titulo)) {
        return res.status(400).json({ message: "el titulo debe ser un texto no vacío" });
    }

    const nuevaTarea = {
        id: generarId(),
        titulo: titulo.trim(),
        completada: false
    };
    tareas.push(nuevaTarea);

    res.status(201).json(nuevaTarea);
});

// Actualizar una tarea
TareasRouter.patch("/:id", validarTarea, (req, res) => {
    const { titulo, completada } = req.body ?? {};

    if (titulo === undefined || titulo === null || titulo === "") {
        return res.status(400).json({ message: "el titulo es obligatorio" });
    }
    if (!esTituloValido(titulo)) {
        return res.status(400).json({ message: "el titulo debe ser un texto no vacío" });
    }
    if (completada === undefined) {
        return res.status(400).json({ message: "completada es obligatorio" });
    }
    if (typeof completada !== "boolean") {
        return res.status(400).json({ message: "completada debe ser true o false" });
    }

    // actualizar el objeto de tarea con los nuevos datos
    req.tarea.titulo = titulo.trim();
    req.tarea.completada = completada;

    res.status(200).json(req.tarea);
});

// Eliminar una tarea
TareasRouter.delete("/:id", validarTarea, (req, res) => {
    const indice = tareas.indexOf(req.tarea);
    tareas.splice(indice, 1);

    res.status(200).json({ message: "Tarea eliminada", tarea: req.tarea });
});

//para ocupar en otros archivos
export default TareasRouter;
