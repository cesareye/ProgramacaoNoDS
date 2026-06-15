const {itensCatalogo} = require('../model/catalogoModel')
const listarItens = (req,res) => {
    return res.status(200).json({
        sucesso: true,
        quantidade: itensCatalogo.length,
        dados: itensCatalogo
    })
}
module.exports = {
    listarItens
}