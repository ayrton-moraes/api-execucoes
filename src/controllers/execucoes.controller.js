const Execucao = require('../models/Execucao');


module.exports = {
    async listar(req, res) {
        const execucoes = await Execucao.find();
        return res.json(execucoes);
    },


    async buscarPorId(req, res) {
        const execucao = await Execucao.findById(req.params.id);
        if (!execucao) {
            return res.status(404).json({ erro: 'Execução não encontrada' });
        }
        return res.json(execucao);
    },


    async criar(req, res) {
        const execucao = await Execucao.create(req.body);
        return res.status(201).json(execucao);
    },


    async atualizar(req, res) {
        const execucao = await Execucao.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );


        if (!execucao) {
            return res.status(404).json({ erro: 'Execução não encontrada' });
        }


        return res.json(execucao);
    },


    async deletar(req, res) {
        const execucao = await Execucao.findByIdAndDelete(req.params.id);

        if (!execucao) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Registro não encontrado'
            });
        }

        return res.status(200).json({
            sucesso: true,
            mensagem: 'Registro removido com sucesso'
        });
    }

};