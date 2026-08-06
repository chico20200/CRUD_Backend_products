const express = require('express');
const router = express.Router();

const products = [
    {
        "id":1,
        "name": "Soya"
    },
    {
        "id":2,
        "name": "Te"
    },
];

router.use((req,res,next)=>{
    console.log("Solicitud "+req.method+" a"+ req.originalUrl);
    next();
});
router.get('/',(req,res)=>{
    return res.json(products);
});

router.get('/:product_id',(req,res,next)=>{
    console.log(req.params)
    const { product_id } = req.params;
    const product = products.find((p)=> product_id == p.id)

    console.log(product);
    if(!product){
        const error = new Error("Producto no encontrado");
        error.status = 404;
        return next(error);
    }

    return res.json(product);
});

router.post('/',(req,res,next)=>{

    console.log(req.body);
    const {name}=req.body;

    if(!name){
        const error = new Error("Valor ingresado no valido");
        error.status = 404;

        return next(error);

    }
    const newProduct = {"id":`${products.length+1}`, "name": name}
    products.push(newProduct);
    return res.status(201).json(newProduct);
});

router.delete('/:product_name',(req,res,next)=>{
    console.log("Eliminando el producto: "+req.params.product_name);
    const {product_name} = req.params
    const productoIndex = products.findIndex((p)=>product_name==p.name);
    if(productoIndex === -1){
        const error = new Error("No se encontró el producto a eliminar");
        error.status(404);

        return next(error);
    }
    products.splice(productoIndex,1)
    return res.send(`Producto ${product_name} eliminado`);
});

module.exports =router;
