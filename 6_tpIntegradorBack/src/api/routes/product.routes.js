/*=======================
	Rutas de producto
=======================*/

import { Router } from "express"; // Importamos el middleware Router para gestionar las rutas
import { validateId, validateProduct } from "../middlewares/middlewares.js";
import { createProduct, getActiveProducts, getAllProducts, getProductById, modifyProduct, removeProduct, uploadProduct } from "../controllers/product.controllers.js";


///////////////////
// Multer

// 1. Importamos y creamos la carpeta /src/public/uploads para subir las imagenes con Multer
import multer from "multer";
import path from "path";


// 2. Definimos una configuracion personalizada del almacenamiento
const storage = multer.diskStorage({ // Guardaremos los archivos en el disco local (servidor)

	// Definimos donde se guardara el archivo
	destination: function(req, file, cb) {
		// Definimos que los archivos se guardaran en la carpeta "public/uploads"
		cb(null, "./src/public/uploads"); // Debemos apuntar a la raiz del proyecto
	},

	// Definimos el nombre final del archivo guardado
	filename: function(req, file, cb) {
		// Como haciamos con los tichets, agregaremos una fecha y un numero random
		const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;

		// Obtenemos la extension original (.png, .jpg, etc)
		const ext = path.extname(file.originalname);

		// El nombre final sera "image-fecha-numerorandom.png"
		cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
	}
});



// 3. Filtro para aceptar solo archivos con tipos de imagen
function fileFilter(req, file, cb) {
	const allowedTypes = /jpeg|jpg|png|gif|webp/;

	// Verificamos la extension del archivo
	const mime = allowedTypes.test(file.mimetype); // Verificamos que el tipo MIME sea imagen (image/jpeg)
	const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());

	// Si pasa estos filtros de tipo mime y extension
	if (mime && ext) {
		cb(null, true); // Se permite el archivo
	} else {
		cb (new Error("Solo se permiten algunas imagenes"));
	}
}


// 4. Inicializamos Multer
const upload = multer({
	storage: storage, // Configuracion para guardar en disco

	fileFilter: fileFilter, // Filtro de archivos validos

	limits: { fileSize: 5 * 1024 * 1024 } // Maximo 5MB
});

// Este upload lo pasare como middleware de ruta a la ruta de subida de archivos POST /api/products/upload


///////////////////

const router = Router(); // Funciona igual que una miniaplicacion de express



///////////////////
// GET active products -> Obtener todos los productos activos
router.get("/active", getActiveProducts);



///////////////////
// GET all products -> Obtener todos los productos
router.get("/", getAllProducts);



///////////////////
// GET product by id -> Obtener producto por id
router.get("/:id", validateId, getProductById);



///////////////////
// POST product -> Crear producto
// router.post("/", validateProduct, createProduct);
router.post("/upload", upload.single("image"), uploadProduct);



///////////////////
// PUT product -> Modificar producto
router.put("/", validateProduct, modifyProduct);



///////////////////
// DELETE product -> Eliminar producto
router.delete("/:id", validateId, removeProduct);



// Exportamos todas las peticiones que atiende router
export default router;