const express = require("express");
const app = express();
const port = 3000;



app.get("/laptops", (request, response) => {

    const laptops = [
        { id: 1, marca: "Lenovo", procesador: "Intel Core i5", memoria: "16 GB", disco: "512 GB" },
        { id: 2, marca: "HP", procesador: "AMD Ryzen 5", memoria: "8 GB", disco: "256 GB" },
        { id: 3, marca: "Dell", procesador: "Intel Core i7", memoria: "16 GB", disco: "1 TB" },
        { id: 4, marca: "Asus", procesador: "AMD Ryzen 7", memoria: "16 GB", disco: "512 GB" },
        { id: 5, marca: "Acer", procesador: "Intel Core i3", memoria: "8 GB", disco: "256 GB" },
    ]

    response.send(laptops);
});

app.get("/laptops", (req, res)=>{
    console.log("Impresion de Todos los datos de laptops");
    console.log("Laptops encontradas: ", laptops);
    res.send(laptops);
});










app.listen(port, () => {
    console.log("Servidor listo en el puerto: " + port);
});
