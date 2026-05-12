import conexao from "../../config/db.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import 'dotenv/config.js';

const modelCliente = {
    cadastrar: async (nome, email, senha) => {

        const senhaHash = await bcrypt.hash(senha, 12);

        try {
            const resultado = await conexao.query("INSERT INTO clientes (nome, email, senha) VALUES (?, ?, ?)",
                [nome, email, senhaHash]
            );
            return resultado;
        } catch (erro) {
            throw erro;
        }
    },
    listar: async() => {
        try {
            const resultado = await conexao.query("SELECT nome, email, senha FROM clientes");
            return resultado;
        } catch (erro) {
            throw erro;
        }
    },
    listarPorId: async(id) => {
        try {
            const resultado = await conexao.query("SELECT nome, email, senha FROM clientes WHERE id = ?", [id]);
            return resultado;
        } catch (erro) {
            throw erro;
        }
    },
    buscarEmail: async(email) => {
        try {
            const resultado = await conexao.query("SELECT id, nome, email, senha FROM clientes WHERE email = ?", [email]);
            return resultado;

        } catch (erro) {
            throw erro;
        }
    },
    validarLogin: async(email, senha) => {
        try {
            const [consulta] = await modelCliente.buscarEmail(email);      

            const combinacao = await bcrypt.compare(senha, consulta[0].senha);

            if(combinacao){
                const acessToken = jwt.sign(
                    {id: consulta[0].id, nome: consulta[0].nome, email: consulta[0].email},
                    process.env.JWT_SECRET,
                    { expiresIn: '25m' }
                );
                return {acessToken};
            }
            else{
                return null;
            }

        } catch (erro) {
            throw erro;
        }
    }
}
export default modelCliente;