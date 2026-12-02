/*============================
    Rutas de exportacion
============================*/
import { Router } from "express";
import { excelProducts, excelSales } from "../controllers/export.controllers.js";
const router = Router();


// Descargar excel de productos
router.get("/products", excelProducts);

// Descargar excel de ventas
router.get("/sales", excelSales);

export default router;