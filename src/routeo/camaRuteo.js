import { Router } from "express"
import { Cama } from '../models/index.js'

export const CamaRouteo = Router();

CamaRouteo.get('/', async (req, res) => {
    try {
        res.json(await Cama.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});

CamaRouteo.get('/:id', async (req, res) => {
    try { 
        res.json(await Cama.findByPk(req.params.id)); 
    } 
    catch (e) { res.status(500).json({ error: e.message }); }
});

CamaRouteo.post('/', async (req, res) => {
    try { 
        res.status(201).json(await Cama.create(req.body)); 
    } 
    catch (e) { res.status(500).json({ error: e.message }); }
});

CamaRouteo.put('/:id', async (req, res) => {
    try { 
        await Cama.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

CamaRouteo.delete('/:id', async (req, res) => {
    try { 
        await Cama.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});