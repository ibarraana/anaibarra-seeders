// SALA HOSPITALIZACION { (PK)numeroSala, idDepartamento(FK), nombreSala }

import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const SalaHospitalizacion = sequelize.define('SalaHospitalizacion', {
  numeroSala: { 
    type: DataTypes.INTEGER, 
    primaryKey: true,
    autoIncrement: true
  },
  idDepartamento: { 
    type: DataTypes.INTEGER,
    allowNull: false
  },
  nombreSala: { 
    type: DataTypes.STRING,
    allowNull: false
  }
});

export default SalaHospitalizacion;

