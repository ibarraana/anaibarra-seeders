import { Router } from "express"
import { PacienteRouteo } from "./pacienteRuteo.js"
import { CamaRouteo } from "./camaRuteo.js"
import { DepartamentoRouteo } from "./departamentoRuteo.js"


const ruteo = Router()

ruteo.use('/paciente', PacienteRouteo)
ruteo.use('/cama', CamaRouteo)
ruteo.use('/departamento', DepartamentoRouteo)

export default ruteo