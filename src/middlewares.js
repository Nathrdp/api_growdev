import { log } from "console";
import { growdevers } from "./dados.js";

export const logMiddleware = (req, res, next) => {
    console.log("Hello middleware!");

    next();
};

export const logRequestMiddleware = (req, res, next) => {
    console.log(req.query);
    console.log(req.hostname);
    console.log(req.ip);
    console.log(req.body);

    next();
};

export const logBody = (req, res, next) => {
    console.log(req.body);
    next();
}

export const validateGrowdeverMiddleware = (req, res, next) => {
    try{
        const body = req.body;

        if(!body.nome) {
            return res.status(400).send ({
                ok: false,
                mensagem: "O campo nome não foi informado."
            })
        }

        if(!body.email) {
            return res.status(400).send ({
                ok: false,
                mensagem: "O campo email não foi informado."
            })
        }

        if(!body.idade) {
            return res.status(400).send ({
                ok: false,
                mensagem: "O campo idade não foi informado."
            })
        }

        next();
    } catch(error) {
        return res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }
}

export const blockNaoMatriculadosMiddleware = (req, res, next) => {
    try {
        const { id } = req.params; 

        const growdever = growdevers.find(item => item.id === id);
        if(!growdever) {
            return next();
        }

        if(!growdever.matriculado) {
            return res.status(400).send({
                ok: false,
                mensagem: "Não é possível atualizar growdevers não matriculados."
            });
        }

        next();
    } catch(error) {
        return res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }
}