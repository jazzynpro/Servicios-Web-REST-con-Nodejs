const express = require("express");
const app = express();
const port = 3000;
let siguienteId = 1;
let laptops = [];

app.use('/laptops', (req, res, next) => {
    console.log("Ingresa a funcion Midelware para validar tokens y permisos");
    next();
});

app.use(express.json());

app.post("/laptops", (req, res) => {
    console.log("Ingresa a creacion de objeto laptop");
    req.body.id = siguienteId++;
    laptops.push(req.body);
    res.send(req.body);
});


app.get("/laptops", (req, res) => {
    console.log("Impresion de Todos los datos de laptops");
    console.log("Laptops encontradas: ", laptops);
    res.send(laptops);
});

app.get("/laptops/:id", (req, res) => {
    console.log("Impresion de datos de laptop por id");
    const id = req.params.id;
    const laptopEncontrada = laptops.find(laptop => laptop.id == id);
    if (laptopEncontrada) {
        console.log("Laptop encontrada; ", laptopEncontrada);
        res.send(laptopEncontrada);
    } else {
        console.log("Laptop no encontrada");
        res.status(404).send({ error: "Laptop no encontrada" });
    }
});

app.put("/laptops/:id", (req, res) => {
    console.log("Actualizacion de datos de laptop por id");
    const id = req.params.id;
    const laptopEncontrada = laptops.find(laptop => laptop.id == id);
    if (laptopEncontrada) {
        laptopEncontrada.marca = req.body.marca;
        laptopEncontrada.procesador = req.body.procesador;
        laptopEncontrada.memoria = req.body.memoria;
        laptopEncontrada.disco = req.body.disco;
        res.send(laptopEncontrada);
    }else{
        res.status(404).send({ error: "Laptop no encontrada" });
    }
});

app.delete("/laptops/:id", (req, res) => {
    console.log("Eliminacion de datos de laptop por id");
    const id = req.params.id;
    const laptopEncontrada = laptops.find(laptop => laptop.id == id);
    if(laptopEncontrada){
        laptops = laptops.filter(laptop => laptop.id != id);
        res.send({ message: "Laptop eliminada correctamente" });
    }else{
        res.status(404).send({ error: "Laptop no encontrada" });
    }
}
);





app.listen(port, () => {
    console.log("Servidor listo en el puerto: " + port);
});
