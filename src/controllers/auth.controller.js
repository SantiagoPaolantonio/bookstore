// Mini CRUD de usuario - AUTH
const { randomUUID } = require("crypto");
const fs = require("fs"); //Este modulo nos sirve para poder trabajar con archivos.

const path = require("path"); //COn este modulo puedo hacer referencias a ubicaicones o contruir la ruta de la ubicacion del recurso

const filePath = path.resolve(__dirname,"../data/users.json");

//Ver usuarios 
const readUsers = () => {
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data);
}

//Escribir usuarios
const writeUsers = (users) => {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2))
}

const register = (req, res) => {
    const {email, password} = req.body;

    //Validamos que llegue la info basica
    if(!email || !password){
        return res.status(400).json({
            ok:false,
            message: 'Email y contraseña son requeridos'
        })
    }

    //Validamos que el email no este en uso
    const users = readUsers();
    const exist = users.find((e) => users.email === email);

    if(exist){
        return res.status(409).json({
            ok:false,
            message:'El usuario ya existe'
        })
    }

    //Crear un objeto con la info del nuevo usuario
    const newUser = {
        id: crypto.randomUUID(),
        email,
        password
    }

    //Sumo el nuevo usuario al array de usuarios
    users.push(newUser);

    //Sobreescribir el JSON con la info de usuarios actualizada
    writeUsers(users);

    return res.status(201).json({
        ok:true,
        message:'Usuario registrado con exito',
        user: {
            id:newUser.id,
            email: newUser.email
        }
    })
}

const login = (req, res) => {
}

module.exports = {
    register,
    login
}