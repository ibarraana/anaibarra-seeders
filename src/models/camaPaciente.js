// CAMASPACIENTES { (PK)codigoCama(FK), (PK)dniPaciente(FK), fechaDesde, fechaHasta }

import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const CamaPaciente = sequelize.define('CamaPaciente', {
  codigoCama: { 
    type: DataTypes.INTEGER, 
    primaryKey: true,
    allowNull: false
  },
  dniPaciente: { 
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false
  },
  fechaDesde: {
    type: DataTypes.DATE,
    allowNull: false
  },
  fechaHasta: {
    type: DataTypes.DATE,
    allowNull: false
  }
});

export default CamaPaciente;
