const express = require("express");
const {body, validationResult} = require('express-validator')
const router = express.Router();


router.get("/", (req, res)=>{
    res.render("pages/index-adm");
})

router.get("/adm-cliente", (req, res)=>{
    res.render("pages/adm-cliente");
})

router.post("/adm-cliente-novo", body('nome').notEmpty(), body('cep').notEmpty().bail().isLength({min:8, max:8}).isNumeric(),body('nomeUsuario').notEmpty().bail().isLength({min:15}),body('email').notEmpty().bail().isEmail(),body('senha').notEmpty().bail().isLength({min:9}),body('tipo').isIn(['1', '2']),body('status').isIn(['0','1']), (req,res) =>{
    const validacao = validationResult(req).isEmpty()
    var mensagem = '';

    if(validacao === false){
        const validacaoArray = validationResult(req).array()

        for(let i =0; i < validacaoArray.length; i++){
            mensagem += `${validacaoArray[i].path} , Erro:${validacaoArray[i].msg} <br>`
        }
        res.send(`Preencha os campos: ${mensagem}`)
    }else{
        res.send('Cliente cadastrado com sucesso!')
    }

})

router.get("/adm-cliente-novo", (req, res)=>{
    res.render("pages/adm-cliente-novo");
})

router.get("/adm-cliente-edit", (req, res)=>{
    res.render("pages/adm-cliente-edit");
})

router.get("/adm-cliente-list", (req, res)=>{
    res.render("pages/adm-cliente-list");
})

router.get("/adm-cliente-del", (req, res)=>{
    res.render("pages/adm-cliente-del");
})







module.exports = router;