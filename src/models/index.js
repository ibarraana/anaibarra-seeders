import Paciente from './paciente.js' 
import HistorialMedico from './historialMedico.js'
import Departamento from './departamento.js'
import Especialidad from './especialidad.js'
import Medico from './medico.js' 
import MedicoDepartamento from './medicoDepartamento.js'
import PacienteCitaMedica from './pacienteCitaMedica.js'
import SalaHospitalizacion from './salaHospitalizacion.js'
import Estado from './estado.js'
import Cama from './cama.js'
import Enfermero from './enfermero.js'
import CamasPaciente from './camaPaciente.js'
import EnfermeroSala from './enfermeroSala.js'
import Tratamiento from './tratamiento.js'

HistorialMedico.belongsTo(Paciente, { foreignKey: 'dniPaciente' })
Paciente.hasMany(HistorialMedico, { foreignKey: 'dniPaciente' })

Medico.belongsTo(Especialidad, { foreignKey: 'codigoEspecialidad' })
Especialidad.hasMany(Medico, { foreignKey: 'codigoEspecialidad' })

MedicoDepartamento.belongsTo(Medico, { foreignKey: 'MedicoDepartamento' })
Medico.hasMany(MedicoDepartamento, { foreignKey: 'MedicoDepartamento' })

Medico.belongsTo(Especialidad, { foreignKey: 'idDepartamento' })
Departamento.hasMany(Medico, { foreignKey: 'idDepartamento' })

PacienteCitaMedica.belongsTo(Medico, { foreignKey: 'numeroMatriculaMedico' })
Medico.hasMany(PacienteCitaMedica, { foreignKey: 'numeroMatriculaMedico' })

PacienteCitaMedica.belongsTo(Paciente, { foreignKey: 'dniPaciente' })
Paciente.hasMany(PacienteCitaMedica, { foreignKey: 'dniPaciente' })

PacienteCitaMedica.belongsTo(Departamento, { foreignKey: 'idDepartamento' })
Departamento.hasMany(PacienteCitaMedica, { foreignKey: 'idDepartamento' })

SalaHospitalizacion.belongsTo(Departamento, { foreignKey: 'idDepartamento' })
Departamento.hasMany(SalaHospitalizacion, { foreignKey: 'idDepartamento' })

Cama.belongsTo(Estado, { foreignKey: 'codigoEstado' })
Estado.hasMany(Cama, { foreignKey: 'codigoEstado' })

CamasPaciente.belongsTo(Cama, { foreignKey: 'codigoCama' })
Cama.hasMany(CamasPaciente, { foreignKey: 'codigoCama' })

CamasPaciente.belongsTo(Paciente, { foreignKey: 'dniPaciente' })
Paciente.hasMany(CamasPaciente, { foreignKey: 'dniPaciente' })

Cama.belongsTo(SalaHospitalizacion, { foreignKey: 'numeroSala' })
SalaHospitalizacion.hasMany(Cama, { foreignKey: 'numeroSala' })

EnfermeroSala.belongsTo(SalaHospitalizacion, { foreignKey: 'numeroSala' })
SalaHospitalizacion.hasMany(EnfermeroSala, { foreignKey: 'numeroSala' })

EnfermerosSalas.belongsTo(Enfermero, { foreignKey: 'codigoEnfermero' })
Enfermero.hasMany(EnfermerosSalas, { foreignKey: 'codigoEnfermero' })

Tratamientos.belongsTo(HistorialMedico, { foreignKey: 'idHistorialMedico' })
HistorialMedico.hasMany(Tratamientos, { foreignKey: 'idHistorialMedico' })

Tratamientos.belongsTo(Medico, { foreignKey: 'numeroMatriculaMedico' })
Medico.hasMany(Tratamientos, { foreignKey: 'numeroMatriculaMedico' })

Tratamientos.belongsTo(Enfermero, { foreignKey: 'codigoEnfermero' })
Enfermero.hasMany(Tratamientos, { foreignKey: 'codigoEnfermero' })

export {
    Paciente,
    HistorialMedico,
    Departamento,
    Especialidad,
    Medico,
    MedicoDepartamento,
    PacienteCitaMedica,
    SalaHospitalizacion,
    Estado,
    Cama,
    CamasPaciente,
    EnfermeroSala,
    Tratamiento
}
