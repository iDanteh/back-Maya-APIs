import { Op, fn, col } from 'sequelize';
import Inversion_Proveedor from '../models/Inversion_Proveedor.Model.js';
import Sucursal from '../models/Sucursal.Model.js';
import Proveedor from '../models/Proveedor.Model.js';

export class Inversion_ProveedorRepository{

    constructor(model){
        this.model = model;
    }

    /**Crear la Inversion*/
    async  create(inversionData){
        return await this.model.create(inversionData);
    }


    /**Inversiones por filtro*/
    async findAll(filters = {}) {
        const where = {};

        if (filters.sucursal_id) {
            where.sucursal_id = filters.sucursal_id;
        }

        if (filters.proveedor_id) {
            where.proveedor_id = filters.proveedor_id;
        }

        if (filters.fecha_inicio && filters.fecha_fin) {
            where.fecha_inversion = {
                [Op.between]: [
                    filters.fecha_inicio,
                    filters.fecha_fin
                ]
            };
        } else if (filters.fecha_inicio) {
            where.fecha_inversion = {
                [Op.gte]: filters.fecha_inicio
            };
        } else if (filters.fecha_fin) {
            where.fecha_inversion = {
                [Op.lte]: filters.fecha_fin
            };
        }

        return await this.model.findAll({
            where,
            include: [
                {
                    model: Sucursal,
                    as: 'sucursal',
                    attributes: ['sucursal_id', 'nombre']
                },
                {
                    model: Proveedor,
                    as: 'proveedor',
                    attributes: ['proveedor_id', 'nombre']
                }
            ],
            order: [
                ['fecha_inversion', 'DESC'],
                ['inversion_id', 'DESC']
            ]
        });
    }

    /**inversiones por sucursal */
    async findByProveedor(proveedor_id) {
        return await this.findAll({ proveedor_id });
    }

    /** inversiones por sucursal*/
    async findBySucursal(sucursal_id) {
        return await this.findAll({ sucursal_id });
    }

    /**inversiones por rango de fechas*/
    async findByFecha(fecha_inicio, fecha_fin) {
        return await this.findAll({
            fecha_inicio,
            fecha_fin
        });
    }

    /**Inversiones totales por sucursal y el proveedor */
    async getTotalBySucursalProveedor(filters = {}) {
        const where = {};

        if (filters.sucursal_id) {
            where.sucursal_id = filters.sucursal_id;
        }

        if (filters.proveedor_id) {
            where.proveedor_id = filters.proveedor_id;
        }

        if (filters.fecha_inicio && filters.fecha_fin) {
            where.fecha_inversion = {
                [Op.between]: [
                    filters.fecha_inicio,
                    filters.fecha_fin
                ]
            };
        } else if (filters.fecha_inicio) {
            where.fecha_inversion = {
                [Op.gte]: filters.fecha_inicio
            };
        } else if (filters.fecha_fin) {
            where.fecha_inversion = {
                [Op.lte]: filters.fecha_fin
            };
        }

        return await this.model.findAll({
            attributes: [
                'sucursal_id',
                'proveedor_id',
                [fn('SUM', col('monto')), 'total_invertido']
            ],
            where,
            include: [
                {
                    model: Sucursal,
                    as: 'sucursal',
                    attributes: ['nombre']
                },
                {
                    model: Proveedor,
                    as: 'proveedor',
                    attributes: ['nombre']
                }
            ],
            group: [
                'sucursal_id',
                'proveedor_id',
                'sucursal.sucursal_id',
                'proveedor.proveedor_id'
            ],
            raw: false
        });
    };


    async findById(inversion_id) {
        return await this.model.findByPk(inversion_id, {
            include: [
                {
                    model: Sucursal,
                    as: 'sucursal',
                    attributes: ['sucursal_id', 'nombre']
                },
                {
                    model: Proveedor,
                    as: 'proveedor',
                    attributes: ['proveedor_id', 'nombre']
                }
            ]
        });
    }

    /**Actualizar una inversión */
    async updateInversion(inversion_id, inversionData) {
        const inversion = await this.model.findByPk(inversion_id);

        if (!inversion) {
            return null;
        }

        await inversion.update(inversionData);

        return await this.findById(inversion_id);
    }

    /**ELiminar una inversión*/
    async deleteInversion(inversion_id) {
        const inversion = await this.model.findByPk(inversion_id);

        if (!inversion) {
            return null;
        }

        await inversion.destroy();

        return inversion;
    }

};


