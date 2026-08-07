//const express = require('express');
const authModel = require("../model/auth.model");



const register = (req, res, next) =>{
    const {username,email,password} = req.body;
    if(!username || !email || !password){
              
        return res.status(400).json({
            mesagge: "Faltan datos"
        })
    }

    const userExist = authModel.findByEmail(email)
    if(userExist){
        
        return res.status(401).json({
            mesagge: "El usuario ya existe"
        });
    }

    const newuser = authModel.createUser(username,email,password);

    return res.status(201).json({
        mesagge: "Usuario registrado correctamente",
        user: newuser
    })
};

exports.register = register;