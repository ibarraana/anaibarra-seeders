import { Router } from "express"
import { Paciente } from '../models/index.js'

export const PacienteRouteo = Router();

PacienteRouteo.get('/', async (req, res) => {
    try {
        res.json(await Paciente.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});

PacienteRouteo.get('/:id', async (req, res) => {
    try { 
        res.json(await Paciente.findByPk(req.params.id)); 
    } 
    catch (e) { res.status(500).json({ error: e.message }); }
});

PacienteRouteo.post('/', async (req, res) => {
    try { 
        res.status(201).json(await Paciente.create(req.body)); 
    } 
    catch (e) { res.status(500).json({ error: e.message }); }
});

PacienteRouteo.put('/:id', async (req, res) => {
    try { 
        await Paciente.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

PacienteRouteo.delete('/:id', async (req, res) => {
    try { 
        await Paciente.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});