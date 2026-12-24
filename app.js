const express = require("express");
const app = express();
const port = 3000;
let siguienteId = 1;
let laptops = [];

app.use('/laptops',(req, res, next)=>{ 
    console.log("Ingresa a funcion Midelware para validar tokens y permisos"); 
    next(); 
}); 

app.use(express.json()); 

app.post("/laptops", (req, res)=>{
    console.log("Ingresa a creacion de objeto laptop");
    req.body.id = siguienteId++;
    laptops.push(req.body);
    res.send(req.body);
});


app.get("/laptops", (req, res)=>{
    console.log("Impresion de Todos los datos de laptops");
    console.log("Laptops encontradas: ", laptops);
    res.send(laptops);
});










app.listen(port, () => {
    console.log("Servidor listo en el puerto: " + port);
});
