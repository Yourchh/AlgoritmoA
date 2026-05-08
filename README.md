# Algoritmo de Búsqueda de Caminos A* (A-Star)

Una implementación interactiva y visual del algoritmo de búsqueda de rutas **A*** desarrollada en JavaScript puro, utilizando la API de Canvas de HTML5. Este proyecto demuestra la eficiencia del algoritmo para encontrar el camino más corto entre dos puntos en un entorno con obstáculos aleatorios.

## 🚀 Demo En Vivo
Puedes ver el algoritmo en funcionamiento aquí: 
[https://yourchh.github.io/AlgoritmoA/](https://yourchh.github.io/AlgoritmoA/)

---

## 📸 Vista Previa del Proyecto
![Demostración del Algoritmo A*](img/screenshot.png)
*Visualización del conjunto abierto (verde), conjunto cerrado (rojo) y la ruta final optimizada (cian).*

---

## 🛠️ Tecnologías Utilizadas
* **Lenguaje:** JavaScript (ES6+)
* **Renderizado:** HTML5 Canvas API
* **Interfaz:** CSS3 Moderno

## 🧠 Conceptos Implementados
El algoritmo utiliza la función de costo $f(n) = g(n) + h(n)$:
* **$g(n)$:** El costo real del camino desde el nodo inicial hasta el nodo $n$.
* **$h(n)$:** Una heurística que estima el costo más barato desde $n$ hasta el objetivo (Distancia de Manhattan).
* **Open Set / Closed Set:** Gestión eficiente de nodos por visitar y nodos evaluados para optimizar el rendimiento.

## ⚙️ Características Técnicas
- **Generación Procedural:** Los obstáculos se generan de forma aleatoria con una probabilidad del 20% en cada ejecución.
- **Cálculo en Tiempo Real:** Visualización paso a paso del proceso de toma de decisiones del algoritmo.
- **Diseño Responsivo:** Adaptación proporcional del tamaño de los "tiles" según las dimensiones del canvas.

---

## 📂 Estructura del Repositorio
```text
├── index.html          # Estructura principal y contenedor del Canvas
├── js/
│   └── pathfinding.js  # Lógica del algoritmo y motor de renderizado
└── README.md           # Documentación del proyecto