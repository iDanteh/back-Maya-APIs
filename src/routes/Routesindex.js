import { Router } from 'express';
import fs from 'fs';
import path from 'path';

const router = Router();
const __dirname = path.resolve(); // Ruta absoluta del proyecto

const routeFiles = fs.readdirSync(__dirname + '/src/routes')
    .filter(file => file.endsWith('.Routes.js'));

// routesReady resuelve cuando TODOS los módulos de ruta ya están registrados.
// index.js lo awaita antes de llamar app.listen() para evitar que las primeras
// peticiones lleguen con rutas aún no montadas (404 falsos al arrancar el servidor).
export const routesReady = Promise.all(
    routeFiles.map(file =>
        import(`./${file}`).then(m => router.use(m.default))
    )
);

export default router;