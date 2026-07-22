import { ProductoModel } from "../models/ProductoModel.js";

export const getProductos = async (req, res) => {
    try {
        const productos = await ProductoModel.findAll();
        if (productos.length === 0) {
            return res.status(404).json({ message: "No se encontraron productos" });
        }
        res.json(productos);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener los productos", error: error.message });
    }
};

export const createProducto = async (req, res) => {
    try {
        const { identificador, nombre, descripcion, precio, cantidad_disponible, categoria } = req.body;
        if (!identificador || !nombre || !descripcion || !precio || !cantidad_disponible || !categoria) {
            return res.status(400).json({ message: "Todos los campos son obligatorios" });
        }

        const nuevoProducto = await ProductoModel.create({
            identificador,
            nombre,
            descripcion,
            precio,
            cantidad_disponible,
            categoria,
        });

        res.status(201).json(nuevoProducto);
    } catch (error) {
        res.status(500).json({ message: "Error al crear el producto", error: error.message });
    }
};

export const getProductoById = async (req, res) => {
    try {
        const { id } = req.params;
        const producto = await ProductoModel.findByPk(id);
        if (producto) {
            res.json(producto);
        } else {
            res.status(404).json({ message: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error al obtener el producto", error: error.message });
    }
};

export const actualizarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const { identificador, nombre, descripcion, precio, cantidad_disponible, categoria } = req.body;
        const producto = await ProductoModel.findByPk(id);
        if (!producto) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        await producto.update({ identificador, nombre, descripcion, precio, cantidad_disponible, categoria });
        res.json({ message: "Producto actualizado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar el producto", error: error.message });
    }
};

export const eliminarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "El ID del producto es obligatorio" });
        }

        const producto = await ProductoModel.findByPk(id);
        if (!producto) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        await producto.destroy();
        res.json({ message: "Producto eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar el producto", error: error.message });
    }
};