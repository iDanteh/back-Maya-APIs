import Inversion_Proveedor from '../models/Inversion_Proveedor.Model.js';
import { Inversion_ProveedorRepository } from '../repositories/Inversion_ProveedorRepository.js';

const inversionRepo = new Inversion_ProveedorRepository(Inversion_Proveedor);

/** Consultar inversiones con filtros opcionales */
export const getInversiones = async(req, res)  => {
        try {
            const {
                sucursal_id,
                proveedor_id,
                fecha_inicio,
                fecha_fin
            } = req.query;

            const filtros = {
                sucursal_id,
                proveedor_id,
                fecha_inicio,
                fecha_fin
            };

            const inversiones = await inversionRepo.findAll(filtros);

            return res.status(200).json({
                data: inversiones,
                total: inversiones.length
            });

        } catch (error) {
            console.error('Error al consultar inversiones:', error);

            return res.status(500).json({
                message: 'Error al consultar las inversiones',
                error: error.message
            });
        }
};

/**Crear Inversion*/

export const createInversion = async (req,res) => {
    try {
        const inversionData = req.body;

        const nuevaInversion = await inversionRepo.create(inversionData);
        res.status(201).json(nuevaInversion);
    } catch (error) {
        res.status(500).json({
            message:'Hubo un error al crear la inversion',
            error
        });
    }
};

/** Consultar inversiones por ID */
export const getInversionById = async (req, res) => {
    try {
        const { inversion_id } = req.params;

        const inversion = await inversionRepo.findById(inversion_id);

        if (!inversion) {
            return res.status(404).json({
                message: 'Inversión no encontrada'
            });
        }

        return res.status(200).json(inversion);

    } catch (error) {
        console.error('Error al obtener inversión:', error);

        return res.status(500).json({
            message: 'Error al obtener la inversión',
            error: error.message
        });
    }
};

/** Consultar inversiones por proveedor */
export const getInversionesByProveedor = async (req, res) => {
    try {
        const { proveedor_id } = req.params;

        const inversiones = await inversionRepo.findByProveedor(proveedor_id);

        return res.status(200).json({
            data: inversiones,
            total: inversiones.length
        });

    } catch (error) {
        console.error('Error al obtener inversiones por proveedor:', error);
        return res.status(500).json({
            error: 'Error al obtener las inversiones del proveedor'
        });
    }
};

/** Consultar inversiones por sucursal */
export const getInversionesBySucursal = async (req, res) => {
    try {
        const { sucursal_id } = req.params;

        const inversiones = await inversionRepo.findBySucursal(sucursal_id);

        return res.status(200).json({
            data: inversiones,
            total: inversiones.length
        });

    } catch (error) {
        console.error('Error al obtener inversiones por sucursal:', error);
        return res.status(500).json({
            error: 'Error al obtener las inversiones de la sucursal'
        });
    }
};

/** Consultar inversiones por rango de fechas */
export const getInversionesByFecha = async (req, res) => {
    try {
        const { fecha_inicio, fecha_fin } = req.query;

        if (!fecha_inicio && !fecha_fin) {
            return res.status(400).json({
                error: 'Debes proporcionar al menos una fecha'
            });
        }

        const inversiones = await inversionRepo.findByFecha(
            fecha_inicio,
            fecha_fin
        );

        return res.status(200).json({
            data: inversiones,
            total: inversiones.length
        });

    } catch (error) {
        console.error('Error al obtener inversiones por fecha:', error);
        return res.status(500).json({
            error: 'Error al obtener las inversiones por fecha'
        });
    }
};

/** Consultar totales agrupados por sucursal y proveedor */
export const getTotalInversiones = async (req, res) => {
    try {
        const {
            sucursal_id,
            proveedor_id,
            fecha_inicio,
            fecha_fin
        } = req.query;

        const totales = await inversionRepo.getTotalBySucursalProveedor({
            sucursal_id,
            proveedor_id,
            fecha_inicio,
            fecha_fin
        });

        return res.status(200).json({
            data: totales,
            total: totales.length
        });

    } catch (error) {
        console.error('Error al obtener totales de inversiones:', error);
        return res.status(500).json({
            error: 'Error al obtener los totales de inversiones'
        });
    }
};

/**Actualizar inversion */
export const updateInversion = async (req, res) => {
    try {
        const { inversion_id } = req.params;
        const {
            sucursal_id,
            proveedor_id,
            monto,
            fecha_inversion,
            observaciones
        } = req.body;
        const datosActualizados = {};

        if (sucursal_id !== undefined) {
            datosActualizados.sucursal_id = sucursal_id;
        }

        if (proveedor_id !== undefined) {
            datosActualizados.proveedor_id = proveedor_id;
        }

        if (monto !== undefined) {
            datosActualizados.monto = monto;
        }

        if (fecha_inversion !== undefined) {
            datosActualizados.fecha_inversion = fecha_inversion;
        }

        if (observaciones !== undefined) {
            datosActualizados.observaciones = observaciones;
        }

        if (Object.keys(datosActualizados).length === 0) {
            return res.status(400).json({
                message: 'No se proporcionaron datos para actualizar'
            });
        }

        const inversionActualizada = await inversionRepo.updateInversion(inversion_id,datosActualizados);

        if (!inversionActualizada) {
            return res.status(404).json({
                message: 'Inversión no encontrada'
            });
        }

        return res.status(200).json({
            message: 'Inversión actualizada correctamente',
            data: inversionActualizada
        });

    } catch (error) {
        console.error('Error al actualizar inversión:', error);

        return res.status(500).json({
            message: 'Error al actualizar la inversión',
            error: error.message
        });
    }
};

export const deleteInversion = async (req, res) => {
    try {
        const { inversion_id } = req.params;

        const inversionEliminada = await inversionRepo.deleteInversion(inversion_id);

        if (!inversionEliminada) {
            return res.status(404).json({
                message: 'Inversión no encontrada'
            });
        }

        return res.status(200).json({
            message: 'Inversión eliminada correctamente',
            data: inversionEliminada
        });

    } catch (error) {
        console.error('Error al eliminar inversión:', error);

        return res.status(500).json({
            message: 'Error al eliminar la inversión',
            error: error.message
        });
    }
};