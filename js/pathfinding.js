var canvas;
var ctx;
var fps = 30;

var columnas = 50;
var filas = 50;
var escenario;

var anchoT, altoT;

const colorMuro = '#000000';
const colorTierra = '#777777';

var principio, fin;
var openSet = [];
var closedSet = [];
var camino = [];
var terminado = false;

function creaArray2D(f, c) {
    var obj = new Array(f);
    for (var i = 0; i < f; i++) {
        obj[i] = new Array(c);
    }
    return obj;
}

function borrarCanvas() {
    canvas.width = canvas.width; 
}

function Casilla(x, y) {
    this.x = x;
    this.y = y;
    this.tipo = 0;
    this.f = 0;
    this.g = 0;
    this.h = 0;
    this.vecinos = [];
    this.padre = null;

    if (Math.floor(Math.random() * 5) == 1) {
        this.tipo = 1;
    }

    this.dibuja = function() {
        var color = (this.tipo == 1) ? colorMuro : colorTierra;
        ctx.fillStyle = color;
        ctx.fillRect(this.x * anchoT, this.y * altoT, anchoT, altoT);
    };

    this.dibujaOS = function() { ctx.fillStyle = '#008000'; ctx.fillRect(this.x * anchoT, this.y * altoT, anchoT, altoT); };
    this.dibujaCS = function() { ctx.fillStyle = '#800000'; ctx.fillRect(this.x * anchoT, this.y * altoT, anchoT, altoT); };
    this.dibujaCamino = function() { ctx.fillStyle = '#00FFFF'; ctx.fillRect(this.x * anchoT, this.y * altoT, anchoT, altoT); };

    this.addVecinos = function(escenario) {
        if (this.x > 0) this.vecinos.push(escenario[this.y][this.x - 1]);
        if (this.x < columnas - 1) this.vecinos.push(escenario[this.y][this.x + 1]);
        if (this.y > 0) this.vecinos.push(escenario[this.y - 1][this.x]);
        if (this.y < filas - 1) this.vecinos.push(escenario[this.y + 1][this.x]);
    };
}

function heuristica(a, b) {
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function borraDelArray(array, elemento) {
    for (var i = array.length - 1; i >= 0; i--) {
        if (array[i] == elemento) array.splice(i, 1);
    }
}

function inicializa() {
    canvas = document.getElementById('canvas');
    ctx = canvas.getContext('2d');

    anchoT = Math.floor(canvas.width / columnas);
    altoT = Math.floor(canvas.height / filas);

    escenario = creaArray2D(filas, columnas);

    for (var i = 0; i < filas; i++) {
        for (var j = 0; j < columnas; j++) {
            escenario[i][j] = new Casilla(j, i);
        }
    }

    for (var i = 0; i < filas; i++) {
        for (var j = 0; j < columnas; j++) {
            escenario[i][j].addVecinos(escenario);
        }
    }

    principio = escenario[0][0];
    fin = escenario[filas - 1][columnas - 1];
    principio.tipo = 0;
    fin.tipo = 0;

    openSet.push(principio);

    setInterval(function() { principal(); }, 1000 / fps);
}

function principal() {
    algoritmo();
    borrarCanvas();
    
    for (var i = 0; i < filas; i++) {
        for (var j = 0; j < columnas; j++) {
            escenario[i][j].dibuja();
        }
    }

    for (var i = 0; i < closedSet.length; i++) closedSet[i].dibujaCS();
    for (var i = 0; i < openSet.length; i++) openSet[i].dibujaOS();
    for (var i = 0; i < camino.length; i++) camino[i].dibujaCamino();
}

function algoritmo() {
    if (terminado == false) {
        if (openSet.length > 0) {
            var ganador = 0;
            for (var i = 0; i < openSet.length; i++) {
                if (openSet[i].f < openSet[ganador].f) ganador = i;
            }

            var actual = openSet[ganador];

            if (actual === fin) {
                var temp = actual;
                camino.push(temp);
                while (temp.padre) {
                    temp = temp.padre;
                    camino.push(temp);
                }
                console.log('Ruta encontrada');
                terminado = true;
            }

            borraDelArray(openSet, actual);
            closedSet.push(actual);

            var vecinos = actual.vecinos;
            for (var i = 0; i < vecinos.length; i++) {
                var vecino = vecinos[i];

                if (!closedSet.includes(vecino) && vecino.tipo == 0) {
                    var tempG = actual.g + 1;

                    if (openSet.includes(vecino)) {
                        if (tempG < vecino.g) vecino.g = tempG;
                    } else {
                        vecino.g = tempG;
                        openSet.push(vecino);
                    }

                    vecino.h = heuristica(vecino, fin);
                    vecino.f = vecino.g + vecino.h;
                    vecino.padre = actual;
                }
            }
        } else {
            console.log('No hay camino posible');
            terminado = true;
        }
    }
}