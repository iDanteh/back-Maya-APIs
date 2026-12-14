import { Router } from 'express';

import {createInversion, getInversionById, getInversiones, getInversionesByFecha,
    getInversionesByProveedor, getInversionesBySucursal,getTotalInversiones,updateInversion,deleteInversion
} from '../controllers/Inversiones.Controllers.js';

const router = Router();

router.get('/api/v1/inversiones',   getInversiones);
router.get('/api/v1/inversiones/:inversion_id', getInversionById);
router.post('/api/v1/inversiones',  createInversion);
router.get('/api/v1/inversiones/sucursal/:sucursal_id', getInversionesBySucursal);
router.get('/api/v1/inversiones/fecha', getInversionesByFecha);
router.get('/api/v1/inversiones/proveedor/:proveedor_id',   getInversionesByProveedor);
router.get('/api/v1/inversiones/totales',   getTotalInversiones);
router.put('/api/v1/inversiones/:inversion_id', updateInversion);
router.delete('/api/v1/inversiones/:inversion_id', deleteInversion);


export default router;
