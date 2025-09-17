/********************************************************************************************************************************************************************************************
 * Obgetivo: arquivo responsavel para criar a API de estados e cidades
 * Data 25/09/2025
 * Autor: Davi de Almeida Santos 
 * Versão 1.0 
 ****************************************************************************************************************************************************************************************************/

//inport do arquivo estado e cidades
const dados = require ('./estados_cidades.js')
const MESSAGE_ERROR = {status: false, statuscode: 500, developament: 'Davi de Almeida Santos' }


// retorna alista de estados 
const getAllEstados = function(){
    // padrao json q sera o retorno 
    let message = {status: true, statuscode : 200, developament: 'Davi de Almeida Santos', uf: []}
    dados.listaDeEstados.estados.forEach(function(item){
        //adiciona um elemento na arrey pela sigla
        message.uf.push(item.sigla)
       
    })
        //adiciona a quantidade 
        message.quantidade = message.uf.length
       
        //if para se a mensagem retornar maior d 1 
        if(message.uf.length > 0 ){
            return message// mensagem aceita
        }else
            return MESSAGE_ERROR //retorna mensagem de erro

   
}

// retorna estado pela sigla 
const getEstadoBySigla = function(sigla){
    let message = {status: true, statuscode : 200, developament: 'Davi de Almeida Santos',  uf: '', descricao: '', capital: '', regiao: ''}

     dados.listaDeEstados.estados.forEach(function(item){
    if(item.sigla.toUpperCase() === sigla.toUpperCase()){
        message.uf = item.sigla
       message.descricao = item.nome
       message.capital = item.capital
       message.regiao = item.regiao
 
return message

}

//retorna a captal do estado filtrando pela siglea 
const getCapitalBySigla = function(sigla){
    let message = {status: true, statuscode : 200, developament: 'Davi de Almeida Santos',  uf: '', descricao: '', capital: ''}

    dados.listaDeEstados.estados.forEach(function(item){
   if(item.sigla.toUpperCase() === sigla.toUpperCase()){
       message.uf = item.sigla
      message.descricao = item.nome
      message.capital = item.capital
      
   }
return message

}
}

// retorna a lista de estados filtrando a região 
const getEstadosByRegiao = function(regiao){

}

// retorna a lista de estados e retorna a capital de um pais 
const getEstadoIsCapitalByPais = function( pais ){

}

//retorna as cidades existentes em um estado filtrando pelas siglas 
const getCidadesBySigla = function(sigla){

}

module.exports = {
    getAllEstados,
}