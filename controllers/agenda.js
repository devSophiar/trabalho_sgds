import { db } from "../db.js";
import CryptoJS from "crypto-js";

const SECRET_KEY = "aham1234";

export const getAgendas = (_, res) => {
    const q = "SELECT * FROM agenda ORDER BY nome";

    db.query(q, (err, data) => {
        if (err) return res.json(err);

        const decryptedData = data.map(item => {
            let nome = "";
            let endereco = "";

            try {
                nome = CryptoJS.AES.decrypt(item.nome, SECRET_KEY).toString(CryptoJS.enc.Utf8);
                endereco = CryptoJS.AES.decrypt(item.endereco, SECRET_KEY).toString(CryptoJS.enc.Utf8);
            } catch (e) {
                console.error("Erro ao descriptografar:", e);
            }

            return {
                ...item,
                nome,
                endereco
            };
        });

        return res.status(200).json(decryptedData);
    });
};


export const addAgenda = (req, res) => {
    console.log("Dados recebidos:", req.body); 

    const q = "INSERT INTO agenda (`nome`, `endereco`, `reputacao`, `status`) VALUES (?)";

    const encryptedNome = CryptoJS.AES.encrypt(req.body.nome, SECRET_KEY).toString();
    const encryptedEndereco = CryptoJS.AES.encrypt(req.body.endereco, SECRET_KEY).toString();

    const values = [
        encryptedNome,
        encryptedEndereco,
        req.body.reputacao,
        req.body.status,
    ];

    db.query(q, [values], (err) => {
        if (err) return res.json(err);

        return res.status(200).json("Registro criado com sucesso (dados criptografados)");
    });
};

export const updateAgenda = (req, res) => {
    const q = "UPDATE agenda SET `nome` = ?, `endereco` = ?, `reputacao` = ?, `statuss` = ? WHERE `codigo` = ?";

    const encryptedNome = CryptoJS.AES.encrypt(req.body.nome, SECRET_KEY).toString();
    const encryptedEndereco = CryptoJS.AES.encrypt(req.body.endereco, SECRET_KEY).toString();

    const values = [
        encryptedNome,
        encryptedEndereco,
        req.body.reputacao,
        req.body.statuss,
    ];

    db.query(q, [...values, req.params.codigo], (err) => {
        if (err) return res.json(err);

        return res.status(200).json("Registro atualizado com sucesso (dados criptografados)");
    });
};


export const deleteAgenda = (req, res) => {
    const q = "DELETE FROM agenda WHERE `codigo` = ?";

    db.query(q, [req.params.codigo], (err) => {
        if (err) return res.json(err);

        return res.status(200).json("Registro deletado com sucesso");
    });
};
