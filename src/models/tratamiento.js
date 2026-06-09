// TRATAMIENTOS { (PK)idHistorialMedico(FK), (PK)numeroMatriculaMedico(FK), (PK)codigoEnfermero(FK), fecha }


import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';


const Tratamientos = sequelize.define('Tratamientos', {
  idHistorialMedico: { 
    type: DataTypes.INTEGER, 
    primaryKey: true,
    allowNull: false
  },
  numeroMatriculaMedico: { 
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false
  },
  codigoEnfermero: { 
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
    references: {
        model: Enfermeros,
        key: 'codigoEnfermero'
    }
  },
  fecha: { 
    type: DataTypes.DATE,
    allowNull: false
  }
});

export default Tratamientos;