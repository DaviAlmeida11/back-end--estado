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

     if (message.uf.length > 0) {
        return message// mensagem aceita
    } else
        return MESSAGE_ERROR //retorna mensagem de erro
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
 if (message.uf.length > 0) {
        return message// mensagem aceita
    } else
        return MESSAGE_ERROR //retorna mensagem de erro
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

   if (message.uf.length > 0) {
        return message// mensagem aceita
    } else
        return MESSAGE_ERROR //retorna mensagem de erro
}



// Exemplo: lista todos os estados da região "Sudeste"

// retorna a lista de estados e retorna a capital de um pais 
const getEstadoIsCapitalByPais = function (pais) {
    let message = { status: false, statuscode: 404, developament: 'Davi de Almeida Santos', capital: [] };


    if (dados.listaDeEstados.pais === pais) {
        dados.listaDeEstados.estados.forEach(capital => {
            if (capital.capital_pais) {
                let pergunta = {
                    capital_atual: (capital.capital_pais.capital),
                    uf: capital.sigla,
                    descricao: capital.nome,
                    capital: capital.capital,
                    regiao: capital.regiao,
                    capital_pais_ano_inicio: (capital.capital_pais.ano_inicio),
                    capital_pais_ano_final: (capital.capital_pais.ano_fim)
                }
                message.capital.push(pergunta)


            }
        })
    }

     if (message.uf.length > 0) {
        return message// mensagem aceita
    } else
        return MESSAGE_ERROR //retorna mensagem de erro
}







//retorna as cidades existentes em um estado filtrando pelas siglas 
const getCidadesBySigla = function (sigla) {
    let message = {   status: false,  statuscode: 404, developament: 'Davi de Almeida Santos', uf : '', estado : '', cidades: [], quantidade_cidades: 0
    }

    dados.listaDeEstados.estados.forEach(function (item) {
        if (item.sigla.toUpperCase() === sigla.toUpperCase()) {
            message.status = true
            message.statuscode = 200
            message.uf = item.sigla
            message.estado = item.nome

            
            const nomesDasCidades = item.cidades.map(cidade => {
                
                return typeof cidade === 'string' ?cidade : cidade.nome
            })


            message.cidades = nomesDasCidades

            message.quantidade_cidades = nomesDasCidades.length
        }
    })

  if (message.uf.length > 0) {
        return message// mensagem aceita
    } else
        return MESSAGE_ERROR //retorna mensagem de erro
}


module.exports = {
    getAllEstados,
}