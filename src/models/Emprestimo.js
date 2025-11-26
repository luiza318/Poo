const BaseModel = require('./BaseModel');

class Emprestimo extends BaseModel {
  constructor({ idExemplar, idUsuario, dataEmprestimo, dataDevolucao}) {
    super(id);
    this.idExemplar = idExemplar;
    this.idUsuario = idUsuario;
    this.dataEmprestimo = dataEmprestimo;
    this.dataDevolucao = dataDevolucao;
  }

  marcarDevolvido(data = new Date()) {
    this.dataDevolucao = data.toISOString().substring(0, 10);
  }
}

module.exports = Emprestimo;
