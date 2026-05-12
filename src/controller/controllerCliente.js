import modelCliente from "../model/modelCliente.js";

const controllerCLiente = {
    cadastrar: async (req, res) => {
        const { nome, email, senha } = req.body;

        try {
            const [resultado] = await modelCliente.cadastrar(nome, email, senha);

            if (resultado.affectedRows > 0) {
                return res.status(201).json({ msg: "Cadastro realizado com sucesso" });
            }
            else {
                return res.status(400).json({ msg: "Falha ao realizar cadastro" });
            }
        } catch (erro) {
            console.log(erro)
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },
    login: async (req, res) => {

        const { email, senha } = req.body;

        try {
            const validar = await modelCliente.validarLogin(email, senha);

            if (!validar) {
                return res.status(401).json({ msg: "Falha ao realizar login" });
            }
            else {
                return res.status(200).json(validar);
            }

        } catch (erro) {
            console.log(erro);
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },
    listar: async (req, res) => {
        try {
            const [objeto] = await modelCliente.listar();
            res.status(200).json(objeto);
        } catch (erro) {
            return res.status(500).json({ msg: "Erro no servidor" });

        }
    },
    listarPorId: async (req, res) => {
        const {id} = req.params;
        try {
            const [objeto] = await modelCliente.listarPorId(id);
            res.status(200).json(objeto);
        } catch (erro) {
            console.log(erro)
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    }
}
export default controllerCLiente;