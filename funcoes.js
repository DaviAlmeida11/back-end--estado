/********************************************************************************************************************************************************************************************
 * Obgetivo: arquivo responsavel para criar a API de estados e cidades
 * Data 25/09/2025
 * Autor: Davi de Almeida Santos 
 * Versão 1.0 
 ****************************************************************************************************************************************************************************************************/

//inport do arquivo estado e cidades
const dados = require('./estados_cidades.js')
const MESSAGE_ERROR = { status: false, statuscode: 500, developament: 'Davi de Almeida Santos' }


// retorna alista de estados 
const getAllEstados = function () {
    // padrao json q sera o retorno 
    let message = { status: true, statuscode: 200, developament: 'Davi de Almeida Santos', uf: [] }
    dados.listaDeEstados.estados.forEach(function (item) {
        //adiciona um elemento na arrey pela sigla
        message.uf.push(item.sigla)

    })
    //adiciona a quantidade 
    message.quantidade = message.uf.length

    //if para se a mensagem retornar maior d 1 
    if (message.uf.length > 0) {
        return message// mensagem aceita
    } else
        return MESSAGE_ERROR //retorna mensagem de erro


}

// retorna estado pela sigla 
const getEstadoBySigla = function (sigla) {
    let message = { status: false, statuscode: 404, developament: 'Davi de Almeida Santos', uf: '', descricao: '', capital: '', regiao: '' }
    dados.listaDeEstados.estados.forEach(function (item) {
        if (item.sigla.toUpperCase() === sigla.toUpperCase()) {
            message.uf = item.sigla
            message.descricao = item.nome
            message.capital = item.capital
            message.regiao = item.regiao
        }
    })

    return message;
}


//retorna a captal do estado filtrando pela siglea 
const getCapitalBySigla = function (sigla) {
    let message = { status: false, statuscode: 404, developament: 'Davi de Almeida Santos', uf: '', descricao: '', regiao: '' }
    dados.listaDeEstados.estados.forEach(function (item) {
        if (item.sigla.toLocaleUpperCase() === sigla.toUpperCase()) {
            message.uf = item.sigla
            message.descricao = item.nome
            message.regiao = item.regiao
        }
    })
    return message
}



// retorna a lista de estados filtrando a região 
const getEstadosByRegiao = function (regiao) {

    let message = { status: false, statuscode: 404, developament: 'Davi de Almeida Santos', regiao: regiao, estados: [] }

    dados.listaDeEstados.estados.forEach(function (item) {
        if (item.regiao.toUpperCase() === regiao.toUpperCase()) {
            message.estados.push({
                uf: item.nome,
                descricao: item.nome,
            })
        }
    })

    return message
}

// Exemplo: lista todos os estados da região "Sudeste"

// retorna a lista de estados e retorna a capital de um pais 
const getEstadoIsCapitalByPais = function(capital) {
    let message = { capital: [] };

    
    if (dados.listaDeEstados.pais === pais) {
        dados.listaDeEstados.pais.forEach(function (item) {
          

            message.capital.push({
                uf: item.sigla,
                descricao: item.nome,
                capital: item.capital,
                regiao: item.regiao,              
                atual: item.capital_pais


            })
            
        })
    }
    

    return message;
}
console.log(getEstadoIsCapitalByPais('BRASIL'))




//retorna as cidades existentes em um estado filtrando pelas siglas 
const getCidadesBySigla = function (sigla) {
    let message = { status: false, statuscode: 404, developament: 'Davi de Almeida Santos', uf: '', descricao: '', quantidade_cidades : '', cidades: [] }

    dados.listaDeEstados.estados.forEach(function (item) {
        if (item.sigla.toUpperCase() === sigla.toUpperCase()) {
            message.quantidade = message.cidades.length
            message.estados.push({
                uf: item.sigla,
                descricao: item.nome,
               cidades: item.cidades
            })
        }
    })

    return message

}
console.log(getCidadesBySigla('AC'))
module.exports = {
    getAllEstados,
}