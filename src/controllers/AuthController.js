// src/controllers/AuthController.js

const conectar = require('../database/db');
const jwt = require('jsonwebtoken');
class AuthController {
    async login(req, res) {
        try {
            const { email } = req.body;
            if (!email) {
                return res.status(400).json({ error: 'O campo email é obrigatório.' });
            }
            const conn = await conectar();
            const [rows] = await conn.query(
                'SELECT * FROM usuario WHERE email = ? LIMIT 1',
                [email]
            );
            if (rows.length === 0) {
                return res.status(400).json({ error: 'Usuário não encontrado.' });
            }
            const usuario = rows[0];
            const token = jwt.sign(
                {
                    id: usuario.idusuario,
                    nome: usuario.nome,
                    email: usuario.email,
                    tipoUser: usuario.tipoUser
                },
                process.env.JWT_SECRET,
                { expiresIn: '1h' }
            );
            return res.json({ message: 'Login realizado com sucesso', token });
        } catch (error) {
            console.error('Erro no login:', error);
            return res.status(500).json({ error: 'Erro interno do servidor' });
        }
    }
}
module.exports = new AuthController();