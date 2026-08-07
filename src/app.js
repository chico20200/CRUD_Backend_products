require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT 
app.use(express.json());



app.get('/',(req,res)=>{
    res.send("Servidor funcionando correctamente");
});

app.listen(port,()=>{
    console.log("server funcionando en http://localhost:"+port);
});

const authRoutes = require('./routes/auth.routes');
app.use('/auth',authRoutes);

const productsRoutes = require('./routes/products.routes');
app.use('/products',productsRoutes);


