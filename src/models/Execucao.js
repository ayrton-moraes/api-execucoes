const mongoose = require('mongoose');


const ExecucaoSchema = new mongoose.Schema({
    entidade: { type: String, required: true },
    entidadeId: { type: String, required: true },
    protocolo: { type: String, required: true },
    dataHoraInicio: { type: String, required: true },
    dataHoraConclusao: { type: String },
    tipo: { type: String },
    status: { type: String },
    arquivoUrl: { type: String, required: true },
    arquivo: { type: String },
    tipoConclusao: { type: String },
    chaveNatureza: { type: String, required: true }
}, {
    timestamps: true
});


module.exports = mongoose.model('Execucao', ExecucaoSchema);