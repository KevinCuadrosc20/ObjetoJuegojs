const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');


const sonidoSalto = new Audio('sounds/salto.mp3');
const sonidoAterrizaje = new Audio('sounds/aterrizaje.mp3');
const sonidoPaso = new Audio('sounds/paso.mp3');


const jugador = {
    x: 100,
    y: 300,
    width: 50,
    height: 50,
    color: '#007bff',
    velocidadX: 5,
    vy: 0,
    gravedad: 0.5,
    fuerzaSalto: -12,
    enElSuelo: true
};

const sueloY = 350;

document.addEventListener('keydown', (e) => {
    
    if (e.key === 'ArrowLeft') {
        jugador.x -= jugador.velocidadX;
        sonidoPaso.play(); 
    }
    if (e.key === 'ArrowRight') {
        jugador.x += jugador.velocidadX;
        sonidoPaso.play(); 
    }

    
    if (e.key === ' ' && jugador.enElSuelo) {
        jugador.vy = jugador.fuerzaSalto;
        jugador.enElSuelo = false;
        sonidoSalto.play(); 
    }
});


function actualizar() {
    // Aplicar gravedad
    jugador.vy += jugador.gravedad;
    jugador.y += jugador.vy;

    // Verificar si toca el suelo
    if (jugador.y + jugador.height >= sueloY) {
        
  
        if (!jugador.enElSuelo) {
            sonidoAterrizaje.play(); 
        }

        jugador.y = sueloY - jugador.height;
        jugador.vy = 0;
        jugador.enElSuelo = true;
    }
}


function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#888';
    ctx.fillRect(0, sueloY, canvas.width, canvas.height - sueloY);

    ctx.fillStyle = jugador.color;
    ctx.fillRect(jugador.x, jugador.y, jugador.width, jugador.height);
}


function loop() {
    actualizar();
    dibujar();
    requestAnimationFrame(loop);
}

loop();