// MedicosDepartamentos { (PK)numeroMatriculaMedico(FK), (PK)idDepartamento(FK) }

import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const MedicoDepartamento = sequelize.define('MedicoDepartamento', {
  numeroMatriculaMedico: { 
    type: DataTypes.INTEGER, 
    primaryKey: true
  },
  idDepartamento: { 
    type: DataTypes.INTEGER, 
    primaryKey: true    
  }
});

export default MedicoDepartamento;

