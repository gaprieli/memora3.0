import conexao from '../config/conexao.js'

const Lugar = conexao.Schema({
    nome: {type: String, required: true},
    descricao: {type: String, required: false},
    localizacao: {type: String, required: false}
})

export default conexao.model('Lugar',Lugar)