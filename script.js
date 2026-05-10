// Array del carrito

let carrito = [];

// Función para agregar juegos

function agregarJuego(nombre, precio){

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    mostrarCarrito();

}

// Mostrar carrito

function mostrarCarrito(){

    let lista = document.getElementById("listaCarrito");

    lista.innerHTML = "";

    let subtotal = 0;

    // Mostrar juegos

    for(let i = 0; i < carrito.length; i++){

        let juego = carrito[i];

        subtotal += juego.precio;

        lista.innerHTML += `
            <p>
                🎮 ${juego.nombre} - RD$${juego.precio}
            </p>
        `;
    }

    // Descuento

    let descuento = 0;

    if(subtotal > 10000){

        descuento = 1000;

    }

    // Total con descuento

    let totalConDescuento = subtotal - descuento;

    // ITBIS

    let itbis = totalConDescuento * 0.18;

    // Total final

    let totalFinal = totalConDescuento + itbis;

    // Mostrar datos

    document.getElementById("subtotal").textContent =
        "Subtotal: RD$" + subtotal;

    document.getElementById("descuento").textContent =
        "Descuento: RD$" + descuento;

    document.getElementById("totalFinal").textContent =
        "Total Final: RD$" + totalFinal.toFixed(2);

    // Consola

    console.log("Subtotal:", subtotal);
    console.log("Descuento:", descuento);
    console.log("ITBIS:", itbis);
    console.log("Total final:", totalFinal);

}

// Función comprar

function comprar(){

    if(carrito.length === 0){

        alert("Tu carrito está vacío");

    }else{

        alert("✅ Compra realizada con éxito");

        carrito = [];

        mostrarCarrito();

    }

}