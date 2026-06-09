// ENFERMEROSALAS { (PK)codigoEnfermero(FK), (PK)numeroSala(FK), horaIngreso, horaEgreso }

import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const EnfermeroSala = sequelize.define('EnfermeroSala', {
  codigoEnfermero: { 
    type: DataTypes.INTEGER, 
    primaryKey: true,
    allowNull: false
  },
  numeroSala: { 
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false
  },
  horaIngreso: { 
    type: DataTypes.DATE,
    allowNull: false
  },
  horaEgreso: { 
    type: DataTypes.DATE,
    allowNull: false
  }
});

export default EnfermeroSala;