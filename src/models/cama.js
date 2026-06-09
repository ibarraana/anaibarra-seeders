// CAMAS { (PK)codigoCama, descripción, codigoEstado(FK), numeroSala(FK) }

import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';


const Cama = sequelize.define('Cama', {
  codigoCama: { 
    type: DataTypes.INTEGER, 
    primaryKey: true,
    autoIncrement: true
  },
  descripción: { 
    type: DataTypes.STRING,
    allowNull: false
  },
  codigoEstado: { 
    type: DataTypes.INTEGER,
    allowNull: false
  },
  numeroSala: { 
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

export default Cama;