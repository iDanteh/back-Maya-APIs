import { Model, DataTypes} from 'sequelize';
import sequelize from '../database/conexion.js';
import Sucursal from './Sucursal.Model.js';
import Proveedor from './Proveedor.Model.js';

class Inversion_Proveedor extends Model{}

Inversion_Proveedor.init({
    inversion_id:{
        type: DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
    },
    sucursal_id:{
        type:DataTypes.STRING(10),
        allowNull: false,
        references:{
            model: Sucursal,
            key: 'sucursal_id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    },
    proveedor_id:{
        type:DataTypes.INTEGER,
        allowNull: true,
        references:{
            model:Proveedor,
            key:'proveedor_id',
        },
        onDelete:'CASCADE',
        onUpdate:'CASCADE',
    },
    monto:{
        type: DataTypes.DECIMAL(12,2),
        allowNull:false,
    },
    fecha_inversion:{
        type:DataTypes.DATEONLY,
        allowNull:false,
    },
    observaciones:{
        type:DataTypes.TEXT,
        allowNull:true
    }
},
{
    sequelize,
    modelName:'Inversion_Proveedor',
    freezeTableName: true,
    timestamps: false
});

Inversion_Proveedor.belongsTo(Proveedor,{foreignKey:'proveedor_id',as: 'proveedor'});
Inversion_Proveedor.belongsTo(Sucursal,{foreignKey:'sucursal_id', as:'sucursal'});

export default Inversion_Proveedor;
