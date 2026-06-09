// PacientesCitasMedicas {(PK)idCitaMedica, fechaHora, dniPaciente(FK), numeroMatriculaMedico(FK)
// idDepartamento(FK), motivoConsulta, diagnosticoResumen }

import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const PacienteCitaMedica = sequelize.define('PacienteCitaMedica', {
  idCitaMedica: { 
    type: DataTypes.INTEGER, 
    primaryKey: true,
    autoIncrement: true
  },
  fechaHora: { 
    type: DataTypes.DATE, 
    allowNull: false
  },
  dniPaciente: { 
    type: DataTypes.INTEGER, 
    allowNull: false
  },
  numeroMatriculaMedico: { 
    type: DataTypes.INTEGER, 
    allowNull: false
  },
  idDepartamento: { 
    type: DataTypes.INTEGER, 
    allowNull: false
  },
  motivoConsulta: { 
    type: DataTypes.STRING, 
    allowNull: false
  },
  diagnosticoResumen: { 
    type: DataTypes.STRING, 
    allowNull: false
  }
});

export default PacienteCitaMedica;
