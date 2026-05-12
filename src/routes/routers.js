import express from 'express';
import controllerCLiente from '../controller/controllerCliente.js';

const router = express.Router();

router.post('/cadastro-cliente', controllerCLiente.cadastrar);
router.post('/login', controllerCLiente.login);
router.get('/api/clientes', controllerCLiente.listar);
router.get('/api/clientes/:id', controllerCLiente.listarPorId);

export default router;