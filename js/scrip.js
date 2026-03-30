// Declaración de variables, capturamos los elementos por su ID
const objetivo = document.getElementById('objetivo');
const pantalla = document.getElementById('pantalla');
const textoPuntos = document.getElementById('puntos');
const textoVidas = document.getElementById('vidas');

// Contadores
let puntos = 0;
let vidas = 3;

// Definición de la función de movimiento
function mover() {
    // Multiplicamos por el ancho y alto disponible para que el
    // azar sea relativo a la pantalla.
    // Math.ramdom() genera un número aleatorio
    const x = Math.floor(Math.random() * (pantalla.offsetWidth - 100));
    const y = Math.floor(Math.random() * (pantalla.offsetHeight - 100));
    // Restamos 100 porque nuestro objetivo ocupa 100px

    // Asignamos las coordenadas al estilo del elemento
    objetivo.style.left = x + "px";
    objetivo.style.top = y + "px";
}

// Bucle de tiempo
setInterval(mover, 1000);

// Contador de puntos
objetivo.addEventListener('click', function(evento){
    
    // Detener la propagación. Sin esto, el click tambien ispararia el 
    // evento del fondo (pantalla) restando una vida
    evento.stopPropagation();

    // Contador
    puntos = puntos + 1;

    // Actualizamos el nodo de texto en HTML
    textoPuntos.innerText = puntos;

    // Llamamos a la función mover para que se siga moviendo el obejtivo
    // luego del click
    mover();

});

// Contador de vidas
pantalla.addEventListener('click', function() {

    // Contador de resta
    vidas = vidas - 1;

    // EFECTO ROJO
    document.body.style.backgroundColor = "red";
    setTimeout(() => {
        document.body.style.backgroundColor = "rgb(127, 136, 255)";
    }, 200);

    // HACER MÁS CHICO EL OBJETIVO
    let tamaño = 100 - (3 - vidas) * 20;
    objetivo.style.width = tamaño + "px";
    objetivo.style.height = tamaño + "px";

    // Actualizamos el nodo de texto en HTML
    textoVidas.innerText = vidas;

    // Condicional de cierre
    if (vidas <= 0) {
        document.body.innerHTML += "<div style='position:fixed;top:0;left:0;width:100%;height:100%;background:black;color:white;display:flex;justify-content:center;align-items:center;font-family:monospace;font-size:3em;z-index:999;letter-spacing:5px;'>GAME OVER</div>";
        
        setTimeout(() => {
            location.reload(); // Reinicia después de 1 segundos
        }, 1000);
    } 
});