import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";

export const ProductoModel = sequelize.define("productos",{
    id:{
        autoIncrement:true,
        primaryKey:true,
        type: DataTypes.INTEGER,
    },
    identificador:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    nombre:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    descripcion:{
        type: DataTypes.STRING,
        allowNull:false,
    },
    precio:{
        type: DataTypes.DECIMAL(10, 2),
        allowNull:false,
    },
    cantidad_disponible:{
        type: DataTypes.STRING,
        allowNull:false,
    },
    categoria:{
        type:DataTypes.STRING,
        allowNull:false,
    },
     estado: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      fecha_creacion:{
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      }     
},
{
    timestamps:false
}
)
