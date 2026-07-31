// src/activities/silabario.js

const nivel0 = ["a", "e", "i", "o", "u", "m", "p", "s", "l", "t", "n", "d", "f"];
const nivel1 = ["el", "la", "de", "que", "y", "a", "en", "un", "ser", "se", "no", "por", "con", "su", "para", "como", "estar", "tener", "le", "lo"];
const nivel2 = [...nivel1, "todo", "pero", "más", "hacer", "o", "poder", "decir", "este", "ir", "otro", "ese", "si", "me", "ya", "ver", "porque", "dar", "cuando", "él", "muy", "sin", "vez", "mucho", "saber", "qué", "sobre", "mi", "alguno", "mismo", "yo"];
const nivel3 = [...nivel2, "también", "hasta", "año", "dos", "querer", "entre", "así", "primero", "desde", "grande", "eso", "ni", "nosotros", "llegar", "pasar", "tiempo", "ella", "sí", "día", "uno", "bien", "poco", "deber", "entonces", "poner", "cosa", "tanto", "hombre", "parecer", "nuestro", "tan", "donde", "ahora", "parte", "después", "vida", "quedar", "siempre", "creer", "hablar", "llevar", "dejar", "nada", "cada", "seguir", "menos", "nuevo", "algo", "sólo"];
const nivel4 = [...nivel3, "pues", "llamar", "venir", "pensar", "aquel", "momento", "sino", "esto", "salir", "volver", "forma", "antes", "bueno", "casa", "aunque", "mundo", "tres", "caso", "estado", "mayor", "mejor", "escribir", "país", "lugar", "persona", "ahí", "sentir", "según", "mirar", "conocer", "nadie", "nunca", "trabajo", "mujer", "historia", "ejemplo", "mientras", "ciudad", "tarde", "ley", "importante", "guerra", "padre", "cambio", "cara", "familia", "idea", "agua", "noche", "juego", "luz", "verdad", "mes", "niño", "madre", "palabra", "libro", "ojo", "hora", "cabeza", "amigo", "sentido", "lado", "centro", "razón", "grupo", "cuerpo", "amor", "final", "pueblo", "fin", "problema", "mano", "dios", "tipo", "voz", "hijo", "arte", "sistema", "política", "sociedad", "fuerza", "partido", "realidad", "obra", "gobierno", "acción", "punto", "programa", "empresa", "número", "derecho", "estudio"];

// Agregamos el nivel 5 que contendrá la misma lista pero su comportamiento de probabilidad cambiará
const listas = { 0: nivel0, 1: nivel1, 2: nivel2, 3: nivel3, 4: nivel4, 5: nivel4 };

const correccionesManuales = {};

export function agregarCorreccion(palabra, separacion) {
    // Guardamos la separación indicada (ej. ["pa", "la", "bra"]) en minúsculas
    correccionesManuales[palabra.toLowerCase()] = separacion.toLowerCase().split('-');
}

export function separarEnSilabas(palabra) {
    const palabraLower = palabra.toLowerCase();
    
    // Si el docente guardó una corrección manual, la usamos
    if (correccionesManuales[palabraLower]) {
        const silabasCorrectas = correccionesManuales[palabraLower];
        let resultado = [];
        let indiceLetra = 0;
        
        for (let silaba of silabasCorrectas) {
            // Cortamos la palabra usando la longitud exacta de la corrección
            // Esto nos permite mantener el formato (Mayúsculas/Minúsculas) exacto de la interfaz
            let longitud = silaba.length;
            resultado.push(palabra.substring(indiceLetra, indiceLetra + longitud));
            indiceLetra += longitud;
        }
        
        // Si sobró alguna letra (por error de tipeo del docente), se la pegamos al final
        if (indiceLetra < palabra.length) {
            resultado[resultado.length - 1] += palabra.substring(indiceLetra);
        }
        
        return resultado;
    }

    // Lógica automática habitual
    let silabas = palabra.match(/(?:[bcdfghjklmnñpqrstvwxyz]*[aeiouáéíóúü]+(?:[bcdfghjklmnñpqrstvwxyz](?![aeiouáéíóúü]))*)/gi);
    return silabas || [palabra];
}

export function obtenerPalabraAleatoria(nivel) {
    const palabras = listas[nivel] || listas[0];
    let pesoTotal = 0;
    
    const opciones = palabras.map(palabra => {
        let peso = 1;
        if (nivel === 0) {
            if (/^[aeiou]$/i.test(palabra)) peso = 3;
        } else if (nivel === 5) {
            peso = 1; // Nivel Experto: Todas las palabras (cortas o largas) son equiprobables
        } else {
            const numSilabas = separarEnSilabas(palabra).length;
            peso = 1 / numSilabas; // Las palabras cortas tienen más peso
        }
        pesoTotal += peso;
        return { palabra, peso };
    });

    let aleatorio = Math.random() * pesoTotal;
    for (let op of opciones) {
        if (aleatorio < op.peso) return op.palabra;
        aleatorio -= op.peso;
    }
    return palabras[0];
}