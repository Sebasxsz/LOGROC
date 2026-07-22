import { Router } from "express";

import { getProductos, getProductoById, createProducto, actualizarProducto, eliminarProducto } from "../controller/ProductoController.js";

export const router = Router();

router.get("/getproducto", getProductos);
router.get("/productos/:id", getProductoById);
router.post("/crearproductos", createProducto);
router.put("/actualizarproductos/:id", actualizarProducto);
router.delete("/eliminarproductos/:id", eliminarProducto);

export default router;