require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT 
app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.use((err, req, res, next) => {
  console.error(err.stack); // Mostrar el error en la consola
  res.status(err.status || 500).json({
    message: err.message || "Error interno del servidor",
    error: err,
  });
});

app.get('/',(req,res)=>{
    res.send("Servidor funcionando correctamente");
});

app.listen(port,()=>{
    console.log("server funcionando en http://localhost:"+port);
});


const productsRoutes = require('./routes/products.routes');
app.use('/products',productsRoutes);


