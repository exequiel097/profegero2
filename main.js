const prompt = require("prompt-sync")();

async function obtenerDatos() {
    let pais = prompt("Ingresar las siglas del país (por ejemplo ARS, MXN, CLP): ");

    
    let respuesta = await fetch(`https://api.exchangerate.fun/latest`);
    let data = await respuesta.json();

    
    if (data.rates[pais.toUpperCase()]) {
        console.log(`1 dólar estadounidense equivale a ${data.rates[pais.toUpperCase()]} ${pais.toUpperCase()}`);
    } else {
        console.log("No se encontró esa moneda. Verifica las siglas ingresadas.");
    }
}

obtenerDatos();
