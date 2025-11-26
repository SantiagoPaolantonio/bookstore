// ENRUTADOR PARA MANEJAR LA AUTENTICACION DE USUARIOS
const express = require("express");
const { register, login } = require("../controllers/auth.controller");

const router = express.Router();
//Llego con /auth/ - esta es la ruta raiz de este enrutador

//Endpoints
router.post("/register", register);
router.post("/login", login);

module.exports = router;