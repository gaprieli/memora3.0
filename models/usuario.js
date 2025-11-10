import conexao from '../config/conexao.js'

const Usuario = conexao.Schema({
    nome: {type:String, required:true},
    email:{type:String, required:true},
    senha:{type:String, required:true},
    bio:{type:String},
    dataNascimento:{type:Date}
})

export default conexao.model('Usuario',Usuario)